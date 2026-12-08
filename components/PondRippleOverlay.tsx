"use client";

import { useEffect, useRef, useState } from "react";

interface WaterRipple {
  x: number;
  y: number;
  startTime: number;
  duration: number;
  maxRadius: number;
  strength: number;
  hasEcho: boolean;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

const MAX_RIPPLES = 7;
const MIN_MOVE_DISTANCE_PX = 48;
const MIN_SPAWN_INTERVAL_MS = 95;

function shouldDisableRipples(): boolean {
  if (typeof window === "undefined") return true;

  // Respect prefers-reduced-motion strictly (static fallback)
  if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
    return true;
  }

  // Static fallback on constrained / low-powered devices
  const nav = navigator as NavigatorWithHints;
  const lowCores =
    typeof nav.hardwareConcurrency === "number" &&
    nav.hardwareConcurrency > 0 &&
    nav.hardwareConcurrency <= 2;
  const lowMemory =
    typeof nav.deviceMemory === "number" &&
    nav.deviceMemory > 0 &&
    nav.deviceMemory <= 2;
  const saveData = Boolean(nav.connection?.saveData);

  return lowCores || lowMemory || saveData;
}

/**
 * Subtle, non-blocking pond-water ripple canvas overlay.
 * - Desktop: spawns restrained ripples along cursor movement (distance + time throttled).
 * - Touchscreens: spawns a gentle ripple on tap only (never tracks continuous drag/scroll).
 * - Automatically idles at 0% CPU when no ripples are active.
 * - Falls back to static (no animation) when reduced-motion is enabled or hardware is constrained.
 */
export function PondRippleOverlay() {
  const [enabled, setEnabled] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const evaluate = () => setEnabled(!shouldDisableRipples());
    evaluate();

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    mq?.addEventListener?.("change", evaluate);
    return () => mq?.removeEventListener?.("change", evaluate);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeCanvas();

    const ripples: WaterRipple[] = [];
    let rafId: number | null = null;
    let lastSpawnTime = 0;
    let lastX = -999;
    let lastY = -999;
    let lastFrameTime = 0;
    let slowFrameStreak = 0;

    const stopLoop = () => {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const drawFrame = (now: number) => {
      if (document.hidden) {
        ripples.length = 0;
        ctx.clearRect(0, 0, width, height);
        rafId = null;
        return;
      }

      // Runtime performance guard: disable smoothly if device struggles (<~22fps)
      if (lastFrameTime > 0) {
        const delta = now - lastFrameTime;
        if (delta > 46) {
          slowFrameStreak += 1;
          if (slowFrameStreak >= 3) {
            ripples.length = 0;
            ctx.clearRect(0, 0, width, height);
            rafId = null;
            setEnabled(false);
            return;
          }
        } else {
          slowFrameStreak = 0;
        }
      }
      lastFrameTime = now;

      ctx.clearRect(0, 0, width, height);

      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        const elapsed = now - r.startTime;
        const progress = elapsed / r.duration;

        if (progress >= 1) {
          ripples.splice(i, 1);
          continue;
        }

        // Smooth easeOutCubic expansion like natural surface tension waves
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const radius = 6 + easeOut * r.maxRadius;

        // Gentle fade-in (first 12%) then long graceful fade-out
        const fadeIn = Math.min(1, progress / 0.12);
        const fadeOut = Math.pow(1 - progress, 1.85);
        const alpha = fadeIn * fadeOut * r.strength;

        if (alpha <= 0.004) continue;

        const strokeWidth = Math.max(0.45, 1.35 * (1 - progress * 0.65));

        // 1. Primary outer water crest (subtle Qevoras plum ink)
        ctx.beginPath();
        ctx.arc(r.x, r.y, radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(74, 15, 58, ${(alpha * 0.14).toFixed(3)})`;
        ctx.lineWidth = strokeWidth;
        ctx.stroke();

        // 2. Soft luminous highlight ring just inside the crest (warm editorial cream/peach)
        if (radius > 9) {
          ctx.beginPath();
          ctx.arc(r.x, r.y, radius - 2.2, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(255, 250, 245, ${(alpha * 0.28).toFixed(3)})`;
          ctx.lineWidth = strokeWidth * 0.85;
          ctx.stroke();
        }

        // 3. Delicate trailing inner echo ripple for pond-drop realism
        if (r.hasEcho && progress > 0.14) {
          const echoProgress = (progress - 0.14) / 0.86;
          const echoEase = 1 - Math.pow(1 - echoProgress, 2.6);
          const echoRadius = 4 + echoEase * (r.maxRadius * 0.66);
          const echoAlpha = Math.pow(1 - echoProgress, 2) * r.strength;

          if (echoAlpha > 0.005) {
            ctx.beginPath();
            ctx.arc(r.x, r.y, echoRadius, 0, Math.PI * 2);
            ctx.strokeStyle = `rgba(247, 185, 165, ${(echoAlpha * 0.2).toFixed(3)})`;
            ctx.lineWidth = Math.max(0.4, strokeWidth * 0.75);
            ctx.stroke();
          }
        }
      }

      if (ripples.length > 0) {
        rafId = requestAnimationFrame(drawFrame);
      } else {
        lastFrameTime = 0;
        rafId = null;
      }
    };

    const spawnRipple = (
      x: number,
      y: number,
      { isTap = false }: { isTap?: boolean } = {}
    ) => {
      const now = performance.now();

      // Enforce hard cap on simultaneous ripples
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift();
      }

      ripples.push({
        x,
        y,
        startTime: now,
        duration: isTap ? 1050 : 920,
        maxRadius: isTap
          ? 88 + Math.random() * 28
          : 64 + Math.random() * 28,
        strength: isTap ? 1 : 0.78,
        hasEcho: isTap || Math.random() > 0.35,
      });

      if (rafId === null) {
        lastFrameTime = 0;
        rafId = requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      // Touchscreens: tap-only, never track continuous touch movement
      if (e.pointerType === "touch") return;

      const now = performance.now();
      if (now - lastSpawnTime < MIN_SPAWN_INTERVAL_MS) return;

      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      if (dx * dx + dy * dy < MIN_MOVE_DISTANCE_PX * MIN_MOVE_DISTANCE_PX) {
        return;
      }

      lastSpawnTime = now;
      lastX = e.clientX;
      lastY = e.clientY;
      spawnRipple(e.clientX, e.clientY, { isTap: false });
    };

    const handlePointerDown = (e: PointerEvent) => {
      // Trigger a gentle drop ripple on tap (touch) or primary click
      if (e.pointerType === "touch" || e.button === 0) {
        lastSpawnTime = performance.now();
        lastX = e.clientX;
        lastY = e.clientY;
        spawnRipple(e.clientX, e.clientY, { isTap: true });
      }
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        ripples.length = 0;
        ctx.clearRect(0, 0, width, height);
        stopLoop();
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("resize", resizeCanvas, { passive: true });
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [enabled]);

  // Static fallback when reduced-motion is enabled or device performance is constrained
  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      role="presentation"
      className="fixed inset-0 z-[30] w-screen h-screen pointer-events-none select-none"
    />
  );
}

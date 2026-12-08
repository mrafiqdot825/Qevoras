"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  generateGlassShards,
  getTransitionMode,
  renderGlassShatterFrame,
  type Point2D,
} from "../utils/glass-shatter";

export interface TriggerTransitionOptions {
  href: string;
  label?: string;
  origin?: Point2D;
  isKeyboard?: boolean;
  onNavigate?: () => void;
}

interface GlassTransitionContextValue {
  triggerTransition: (options: TriggerTransitionOptions) => void;
  isTransitioning: boolean;
}

const GlassTransitionContext = createContext<GlassTransitionContextValue | null>(
  null
);

export function useGlassTransition(): GlassTransitionContextValue {
  const ctx = useContext(GlassTransitionContext);
  if (!ctx) {
    throw new Error(
      "useGlassTransition must be used within a GlassTransitionProvider"
    );
  }
  return ctx;
}

/**
 * Resolves the impact origin in viewport coordinates from a pointer/mouse/keyboard event.
 * Falls back to the element's bounding-box center for keyboard activation (Enter/Space).
 */
export function getEventImpactOrigin(
  e: React.MouseEvent<HTMLElement> | React.KeyboardEvent<HTMLElement>
): { origin: Point2D; isKeyboard: boolean } {
  const target = e.currentTarget;
  const rect = target.getBoundingClientRect();
  const center: Point2D = {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
  };

  if ("clientX" in e) {
    // Keyboard activation on <a>/<button> dispatches a MouseEvent with detail === 0 and (0, 0)
    const isKeyboard = e.detail === 0 && e.clientX === 0 && e.clientY === 0;
    if (!isKeyboard && (e.clientX > 0 || e.clientY > 0)) {
      return {
        origin: { x: e.clientX, y: e.clientY },
        isKeyboard: false,
      };
    }
    return { origin: center, isKeyboard: true };
  }

  return { origin: center, isKeyboard: true };
}

const SHATTER_DURATION_MS = 560;
const FADE_DURATION_MS = 220;

export function GlassTransitionProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  const [overlayKind, setOverlayKind] = useState<"none" | "shatter" | "fade">(
    "none"
  );
  const [announcement, setAnnouncement] = useState("");

  const cancelActiveTransition = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (fadeTimerRef.current !== null) {
      window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => cancelActiveTransition();
  }, [cancelActiveTransition]);

  const performNavigation = useCallback(
    (href: string, isKeyboard: boolean, label?: string, onNavigate?: () => void) => {
      onNavigate?.();

      if (href === "#" || href === "") {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
        if (window.location.hash) {
          window.history.pushState(null, "", window.location.pathname);
        }
        if (isKeyboard) {
          const main = document.querySelector("main");
          if (main instanceof HTMLElement) {
            if (!main.hasAttribute("tabindex")) main.setAttribute("tabindex", "-1");
            main.focus({ preventScroll: true });
          }
        }
        setAnnouncement(label ? `Navigated to ${label}` : "Returned to top of page");
        return;
      }

      if (href.startsWith("#")) {
        const targetId = href.slice(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: "instant" as ScrollBehavior,
            block: "start",
          });
          window.history.pushState(null, "", href);
          if (isKeyboard) {
            if (!targetEl.hasAttribute("tabindex")) {
              targetEl.setAttribute("tabindex", "-1");
            }
            targetEl.focus({ preventScroll: true });
          }
          setAnnouncement(`Navigated to ${label || targetId}`);
        }
        return;
      }

      // Internal Next.js route navigation (zero delay)
      router.push(href);
      setAnnouncement(label ? `Navigating to ${label}` : "Navigating to page");
    },
    [router]
  );

  const triggerTransition = useCallback(
    ({
      href,
      label,
      origin,
      isKeyboard = false,
      onNavigate,
    }: TriggerTransitionOptions) => {
      cancelActiveTransition();

      const mode = getTransitionMode();

      // Reduced-motion users get immediate navigation with zero animation
      if (mode === "none") {
        setOverlayKind("none");
        performNavigation(href, isKeyboard, label, onNavigate);
        return;
      }

      // Slower / constrained devices get a lightweight, non-blocking fade fallback
      if (mode === "fade") {
        setOverlayKind("fade");
        performNavigation(href, isKeyboard, label, onNavigate);
        fadeTimerRef.current = window.setTimeout(() => {
          setOverlayKind("none");
          fadeTimerRef.current = null;
        }, FADE_DURATION_MS);
        return;
      }

      // Full cinematic glass-shatter transition
      const width = window.innerWidth;
      const height = window.innerHeight;
      const impactX = origin ? origin.x : width * 0.5;
      const impactY = origin ? origin.y : height * 0.35;

      const shards = generateGlassShards(width, height, impactX, impactY);

      setOverlayKind("shatter");

      // Paint frame 0 (intact frosted glass) synchronously on next frame,
      // then immediately switch the page underneath so zero navigation delay occurs.
      rafRef.current = requestAnimationFrame(() => {
        const canvas = canvasRef.current;
        if (!canvas) {
          performNavigation(href, isKeyboard, label, onNavigate);
          setOverlayKind("none");
          return;
        }

        const ctx = canvas.getContext("2d");
        if (!ctx) {
          performNavigation(href, isKeyboard, label, onNavigate);
          setOverlayKind("none");
          return;
        }

        // Cap DPR at 2 for crisp retina edges without excessive pixel fill cost
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        // Draw intact glass pane at t = 0, then navigate underneath immediately
        renderGlassShatterFrame(
          ctx,
          width,
          height,
          impactX,
          impactY,
          shards,
          0,
          SHATTER_DURATION_MS
        );
        performNavigation(href, isKeyboard, label, onNavigate);

        const startTime = performance.now();
        let lastFrameTime = startTime;
        let slowFrameStreak = 0;

        const step = (now: number) => {
          const elapsed = now - startTime;
          const delta = now - lastFrameTime;
          lastFrameTime = now;

          // Runtime performance guard: if device drops below ~20fps for 2 frames,
          // switch gracefully to a clean fade-out rather than stuttering.
          if (delta > 52) {
            slowFrameStreak += 1;
            if (slowFrameStreak >= 2) {
              setOverlayKind("fade");
              fadeTimerRef.current = window.setTimeout(() => {
                setOverlayKind("none");
                fadeTimerRef.current = null;
              }, 160);
              rafRef.current = null;
              return;
            }
          } else {
            slowFrameStreak = 0;
          }

          if (elapsed >= SHATTER_DURATION_MS) {
            ctx.clearRect(0, 0, width, height);
            setOverlayKind("none");
            rafRef.current = null;
            return;
          }

          renderGlassShatterFrame(
            ctx,
            width,
            height,
            impactX,
            impactY,
            shards,
            elapsed,
            SHATTER_DURATION_MS
          );
          rafRef.current = requestAnimationFrame(step);
        };

        rafRef.current = requestAnimationFrame(step);
      });
    },
    [cancelActiveTransition, performNavigation]
  );

  return (
    <GlassTransitionContext.Provider
      value={{
        triggerTransition,
        isTransitioning: overlayKind !== "none",
      }}
    >
      {children}

      {/* Non-blocking Canvas 2D Glass Shatter Overlay */}
      {overlayKind === "shatter" && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          role="presentation"
          className="fixed inset-0 z-[100] w-screen h-screen pointer-events-none select-none"
        />
      )}

      {/* Lightweight Fallback Fade Overlay for Slower Devices */}
      {overlayKind === "fade" && (
        <div
          aria-hidden="true"
          role="presentation"
          className="fixed inset-0 z-[100] pointer-events-none select-none glass-transition-fade-fallback"
        />
      )}

      {/* Screen-reader navigation announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </GlassTransitionContext.Provider>
  );
}

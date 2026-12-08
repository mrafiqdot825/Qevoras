"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { Flashlight, FlashlightOff, Compass, Lock } from "lucide-react";

interface FlashlightContextValue {
  isActive: boolean;
  toggle: () => void;
  enable: () => void;
  disable: () => void;
}

const FlashlightContext = createContext<FlashlightContextValue | null>(null);

export function useFlashlight(): FlashlightContextValue {
  const ctx = useContext(FlashlightContext);
  if (!ctx) {
    throw new Error("useFlashlight must be used within a FlashlightProvider");
  }
  return ctx;
}

interface NavigatorWithHints extends Navigator {
  deviceMemory?: number;
  connection?: {
    saveData?: boolean;
  };
}

function isLowPowerDevice(): boolean {
  if (typeof navigator === "undefined") return false;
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

export function FlashlightProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isActive, setIsActive] = useState(false);
  const [isStaticBeam, setIsStaticBeam] = useState(false);
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const overlayRef = useRef<HTMLDivElement | null>(null);
  const targetPos = useRef({ x: 0, y: 0 });
  const currentPos = useRef({ x: 0, y: 0 });
  const rafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef(false);
  const lowPowerRef = useRef(false);

  // Detect touch capability, reduced-motion, and low-power hints on mount
  useEffect(() => {
    const coarsePointer = window.matchMedia?.("(pointer: coarse)").matches;
    const hasTouch = "ontouchstart" in window || navigator.maxTouchPoints > 0;
    const prefersReduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    setIsTouchDevice(Boolean(coarsePointer || hasTouch));
    reducedMotionRef.current = prefersReduced;
    lowPowerRef.current = isLowPowerDevice();

    // For reduced-motion users, start in static spotlight mode so there is zero motion
    if (prefersReduced) {
      setIsStaticBeam(true);
    }

    const mq = window.matchMedia?.("(prefers-reduced-motion: reduce)");
    const onChange = (e: MediaQueryListEvent) => {
      reducedMotionRef.current = e.matches;
      if (e.matches) setIsStaticBeam(true);
    };
    mq?.addEventListener?.("change", onChange);
    return () => mq?.removeEventListener?.("change", onChange);
  }, []);

  const applyBeamPosition = useCallback((x: number, y: number) => {
    const el = overlayRef.current;
    if (!el) return;
    el.style.setProperty("--fl-x", `${Math.round(x)}px`);
    el.style.setProperty("--fl-y", `${Math.round(y)}px`);
  }, []);

  const enable = useCallback(() => {
    setIsActive(true);
    setAnnouncement(
      "Flashlight mode enabled. Move cursor, touch, or tab to explore. Press Escape to exit."
    );
  }, []);

  const disable = useCallback(() => {
    setIsActive(false);
    setAnnouncement("Flashlight mode disabled.");
  }, []);

  const toggle = useCallback(() => {
    setIsActive((prev) => {
      const next = !prev;
      setAnnouncement(
        next
          ? "Flashlight mode enabled. Move cursor, touch, or tab to explore. Press Escape to exit."
          : "Flashlight mode disabled."
      );
      return next;
    });
  }, []);

  // Center beam and wire pointer, touch, keyboard focus, and Escape key when active
  useEffect(() => {
    if (!isActive) {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
      return;
    }

    const centerX = window.innerWidth * 0.5;
    const centerY = window.innerHeight * 0.42;
    targetPos.current = { x: centerX, y: centerY };
    currentPos.current = { x: centerX, y: centerY };
    applyBeamPosition(centerX, centerY);

    // Responsive beam radius: generous enough for comfortable reading
    const updateRadius = () => {
      const el = overlayRef.current;
      if (!el) return;
      const w = window.innerWidth;
      const radius = isStaticBeam
        ? Math.min(340, Math.max(220, Math.round(w * 0.34)))
        : w < 640
          ? 185
          : 235;
      el.style.setProperty("--fl-radius", `${radius}px`);
    };
    updateRadius();

    const stopLoop = () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };

    // Smooth rAF interpolation that automatically idles at 0% CPU when settled
    const scheduleLoop = () => {
      if (rafRef.current !== null) return;

      const tick = () => {
        const dx = targetPos.current.x - currentPos.current.x;
        const dy = targetPos.current.y - currentPos.current.y;

        if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) {
          currentPos.current.x = targetPos.current.x;
          currentPos.current.y = targetPos.current.y;
          applyBeamPosition(currentPos.current.x, currentPos.current.y);
          rafRef.current = null;
          return;
        }

        currentPos.current.x += dx * 0.24;
        currentPos.current.y += dy * 0.24;
        applyBeamPosition(currentPos.current.x, currentPos.current.y);
        rafRef.current = requestAnimationFrame(tick);
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    const moveTo = (x: number, y: number) => {
      targetPos.current.x = x;
      targetPos.current.y = y;

      // Reduced motion or low-power devices: snap directly with zero rAF loop
      if (reducedMotionRef.current || lowPowerRef.current) {
        currentPos.current.x = x;
        currentPos.current.y = y;
        applyBeamPosition(x, y);
        return;
      }

      scheduleLoop();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isStaticBeam) return;
      // Ignore touch pointermove here if handled by passive touch listeners
      if (e.pointerType === "touch") return;
      moveTo(e.clientX, e.clientY);
    };

    const handleTouch = (e: TouchEvent) => {
      if (isStaticBeam) return;
      const touch = e.touches[0];
      if (!touch) return;
      // Offset beam slightly above the fingertip so the finger never blocks what's revealed
      moveTo(touch.clientX, Math.max(40, touch.clientY - 36));
    };

    // Keyboard navigation: automatically illuminate whichever element receives focus
    const handleFocusIn = (e: FocusEvent) => {
      const target = e.target;
      if (!(target instanceof HTMLElement)) return;
      const rect = target.getBoundingClientRect();
      if (rect.width === 0 && rect.height === 0) return;
      moveTo(rect.left + rect.width / 2, rect.top + rect.height / 2);
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        disable();
      }
    };

    const handleResize = () => {
      updateRadius();
      if (isStaticBeam) {
        const cx = window.innerWidth * 0.5;
        const cy = window.innerHeight * 0.42;
        currentPos.current = { x: cx, y: cy };
        targetPos.current = { x: cx, y: cy };
        applyBeamPosition(cx, cy);
      }
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchstart", handleTouch, { passive: true });
    window.addEventListener("touchmove", handleTouch, { passive: true });
    window.addEventListener("focusin", handleFocusIn, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      stopLoop();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchstart", handleTouch);
      window.removeEventListener("touchmove", handleTouch);
      window.removeEventListener("focusin", handleFocusIn);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [isActive, isStaticBeam, applyBeamPosition, disable]);

  const toggleStaticMode = () => {
    setIsStaticBeam((prev) => {
      const next = !prev;
      setAnnouncement(
        next
          ? "Switched to static centered spotlight."
          : "Switched to cursor and touch following beam."
      );
      return next;
    });
  };

  return (
    <FlashlightContext.Provider
      value={{ isActive, toggle, enable, disable }}
    >
      {children}

      {/* Dark-room radial beam overlay — non-blocking, GPU-composited */}
      {isActive && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          role="presentation"
          className="flashlight-overlay fixed inset-0 z-[75] pointer-events-none select-none"
        />
      )}

      {/* Always-illuminated, accessible floating control bar while Flashlight Mode is active */}
      {isActive && (
        <aside
          aria-label="Flashlight mode controls"
          className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-[90] flex items-center gap-2 bg-[var(--bg-surface)]/95 backdrop-blur-md border border-[var(--border-subtle)] shadow-[0_12px_36px_rgba(0,0,0,0.45)] px-3 py-2 rounded-none text-[var(--ink)]"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--plum)] pr-1">
            <Flashlight className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden sm:inline font-serif tracking-tight text-sm">
              Flashlight
            </span>
          </span>

          {/* Touch & accessibility mode toggle: Follow vs Static centered beam */}
          {(isTouchDevice || isStaticBeam) && (
            <button
              type="button"
              onClick={toggleStaticMode}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium bg-white hover:bg-[var(--bg-canvas)] text-[var(--ink)] border border-[var(--border-subtle)] rounded-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--plum)]"
              aria-pressed={isStaticBeam}
              title={
                isStaticBeam
                  ? "Switch to follow pointer or finger"
                  : "Lock spotlight to center for comfortable scrolling"
              }
            >
              {isStaticBeam ? (
                <>
                  <Compass className="w-3.5 h-3.5 text-[var(--plum)]" aria-hidden="true" />
                  <span>Follow</span>
                </>
              ) : (
                <>
                  <Lock className="w-3.5 h-3.5 text-[var(--plum)]" aria-hidden="true" />
                  <span>Static Beam</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={disable}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[var(--plum)] hover:bg-[var(--plum-hover)] text-white rounded-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--plum)]"
          >
            <FlashlightOff className="w-3.5 h-3.5 text-[var(--butter)]" aria-hidden="true" />
            <span>Exit</span>
            <kbd className="hidden sm:inline-block ml-0.5 px-1 py-0.5 text-[10px] font-mono bg-white/15 text-white/90">
              Esc
            </kbd>
          </button>
        </aside>
      )}

      {/* Screen-reader status announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {announcement}
      </div>
    </FlashlightContext.Provider>
  );
}

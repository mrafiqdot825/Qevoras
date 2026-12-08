"use client";

import { useEffect, useRef, useState } from "react";

const CLICKABLE_SELECTOR =
  'a, button, input, textarea, select, [role="button"], [data-clickable="true"], label';

/**
 * Custom grey-dot pointer cursor:
 * - Default: 26px circle rgba(72,62,68,.55)
 * - Hover clickable: 38px circle rgba(72,62,68,.35)
 * - Pressed: 44px hollow dark ring (5px border rgba(20,16,18,.9))
 * - Recording mode (?rec): 50px / 58px / 62px (7px border)
 * Automatically disabled on touch devices and prefers-reduced-motion.
 */
export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [enabled, setEnabled] = useState(false);
  const [isRec, setIsRec] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFine = window.matchMedia?.("(pointer: fine)").matches;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    setEnabled(true);
    setIsRec(window.location.search.includes("rec"));
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const el = cursorRef.current;
      if (el) {
        el.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
      setVisible(true);
      const target = e.target as HTMLElement | null;
      setHovered(Boolean(target?.closest(CLICKABLE_SELECTOR)));
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      setPressed(true);
    };

    const onUp = () => setPressed(false);
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled) return null;

  const size = pressed
    ? isRec
      ? 62
      : 44
    : hovered
      ? isRec
        ? 58
        : 38
      : isRec
        ? 50
        : 26;

  const borderWidth = isRec ? 7 : 5;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      role="presentation"
      style={{
        width: `${size}px`,
        height: `${size}px`,
        marginLeft: `${-size / 2}px`,
        marginTop: `${-size / 2}px`,
        backgroundColor: pressed
          ? "transparent"
          : hovered
            ? "rgba(72, 62, 68, 0.35)"
            : "rgba(72, 62, 68, 0.55)",
        border: pressed
          ? `${borderWidth}px solid rgba(20, 16, 18, 0.9)`
          : "0px solid transparent",
        opacity: visible ? 1 : 0,
        transition:
          "width 250ms cubic-bezier(.16,1,.3,1), height 250ms cubic-bezier(.16,1,.3,1), margin 250ms cubic-bezier(.16,1,.3,1), background-color 250ms cubic-bezier(.16,1,.3,1), border 200ms cubic-bezier(.16,1,.3,1), opacity 200ms ease",
      }}
      className="fixed top-0 left-0 z-[120] rounded-full pointer-events-none select-none will-change-transform"
    />
  );
}

"use client";

import React from "react";
import {
  getEventImpactOrigin,
  useGlassTransition,
} from "./GlassTransitionProvider";

export interface GlassTransitionLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  transitionLabel?: string;
  onBeforeNavigate?: () => void;
}

/**
 * Drop-in accessible navigation link that triggers the cinematic glass-shatter
 * page/section transition while preserving native modifier-key behavior
 * (Cmd/Ctrl/Shift/Alt-click, middle-click), keyboard navigation, and touch events.
 */
export function GlassTransitionLink({
  href,
  transitionLabel,
  onBeforeNavigate,
  onClick,
  children,
  ...rest
}: GlassTransitionLinkProps) {
  const { triggerTransition } = useGlassTransition();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Preserve native browser behavior for new-tab / modifier clicks & external URLs
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      rest.target === "_blank" ||
      /^(https?:|mailto:|tel:)/.test(href)
    ) {
      return;
    }

    e.preventDefault();
    const { origin, isKeyboard } = getEventImpactOrigin(e);
    triggerTransition({
      href,
      label:
        transitionLabel ||
        (typeof children === "string" ? children : rest["aria-label"]),
      origin,
      isKeyboard,
      onNavigate: onBeforeNavigate,
    });
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

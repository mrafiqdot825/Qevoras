"use client";

import React, { forwardRef } from "react";
import { GlassTransitionLink } from "../GlassTransitionLink";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "surface"
  | "ghost"
  | "outline"
  | "dark";

export type ButtonSize = "xs" | "sm" | "md" | "lg" | "xl" | "icon" | "icon-sm";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: React.ReactNode;
  iconPosition?: "left" | "right";
  href?: string;
  target?: string;
  rel?: string;
  glow?: boolean;
  shimmer?: boolean;
  fullWidth?: boolean;
  glassTransition?: boolean;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#f39419] hover:bg-[#df8410] text-white shadow-[0_10px_24px_rgba(243,148,25,0.28)] hover:shadow-[0_14px_30px_rgba(243,148,25,0.36)] border border-transparent active:scale-[0.98]",
  secondary:
    "bg-white hover:bg-[#fdf4ee] text-[#1d1a1c] border border-[#1d1a1c]/12 shadow-[0_6px_18px_rgba(110,60,50,0.08)] hover:shadow-[0_10px_26px_rgba(110,60,50,0.14)] active:scale-[0.98]",
  surface:
    "bg-[#fdf4ee] hover:bg-white text-[#1d1a1c] border border-[#1d1a1c]/10 shadow-xs hover:shadow-md active:scale-[0.98]",
  outline:
    "bg-transparent hover:bg-[#1d1a1c] text-[#1d1a1c] hover:text-white border-[1.4px] border-[#1d1a1c] active:scale-[0.98]",
  ghost:
    "bg-transparent hover:bg-white/60 text-[#5c5156] hover:text-[#1d1a1c] border border-transparent active:scale-[0.98]",
  dark:
    "bg-[#1d1a1c] hover:bg-[#322b2f] text-white border border-transparent shadow-[0_10px_24px_rgba(29,26,28,0.25)] active:scale-[0.98]",
};

const sizeStyles: Record<ButtonSize, string> = {
  xs: "px-3.5 py-1.5 text-xs rounded-[10px] gap-1.5 font-medium",
  sm: "px-4 py-2 text-xs sm:text-sm rounded-[11px] gap-2 font-medium",
  md: "px-5 py-2.5 text-sm sm:text-base rounded-[12px] gap-2.5 font-medium",
  lg: "px-7 py-3.5 text-base rounded-full gap-3 font-semibold",
  xl: "px-8 py-4 text-base sm:text-lg rounded-full gap-3.5 font-semibold",
  icon: "p-2.5 rounded-[11px] aspect-square items-center justify-center",
  "icon-sm": "p-1.5 rounded-[9px] aspect-square items-center justify-center",
};

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(
  (
    {
      variant = "primary",
      size = "md",
      icon,
      iconPosition = "left",
      href,
      target,
      rel,
      glow = false,
      shimmer = false,
      fullWidth = false,
      glassTransition = true,
      className = "",
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses =
      "relative inline-flex items-center justify-center transition-all duration-200 cursor-pointer select-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--plum)] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed group";

    const widthClass = fullWidth ? "w-full" : "";
    const glowClass = glow
      ? "relative after:absolute after:-inset-1 after:rounded-none after:bg-[var(--plum)]/20 after:blur-md after:-z-10 after:opacity-70 hover:after:opacity-100 after:transition-opacity"
      : "";
    const shimmerClass = shimmer ? "overflow-hidden" : "";

    const combinedClasses = `${baseClasses} ${variantStyles[variant]} ${sizeStyles[size]} ${widthClass} ${glowClass} ${shimmerClass} ${className}`.trim();

    const content = (
      <>
        {shimmer && (
          <span className="absolute inset-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-[300%] transition-transform duration-1000 ease-out pointer-events-none" />
        )}

        {icon && iconPosition === "left" && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:scale-105">
            {icon}
          </span>
        )}

        {children && <span>{children}</span>}

        {icon && iconPosition === "right" && (
          <span className="inline-flex shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
            {icon}
          </span>
        )}
      </>
    );

    if (href) {
      const isInternalTransition =
        glassTransition &&
        target !== "_blank" &&
        (href.startsWith("#") || href.startsWith("/"));

      if (isInternalTransition) {
        return (
          <GlassTransitionLink
            href={href}
            target={target}
            rel={rel}
            className={combinedClasses}
            {...(props as any)}
          >
            {content}
          </GlassTransitionLink>
        );
      }

      return (
        <a
          ref={ref as React.Ref<HTMLAnchorElement>}
          href={href}
          target={target}
          rel={rel}
          className={combinedClasses}
          {...(props as any)}
        >
          {content}
        </a>
      );
    }

    return (
      <button
        ref={ref as React.Ref<HTMLButtonElement>}
        disabled={disabled}
        className={combinedClasses}
        {...props}
      >
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";

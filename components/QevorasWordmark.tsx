import React from "react";

interface QevorasWordmarkProps {
  variant?: "navbar" | "footer";
  className?: string;
}

/**
 * Brand wordmark lockup where the sculptural Q logo mark acts as the leading "Q",
 * optically kerned directly into "evoras". Accessible as "Qevoras" to screen readers.
 */
export function QevorasWordmark({
  variant = "navbar",
  className = "",
}: QevorasWordmarkProps) {
  const isNavbar = variant === "navbar";

  return (
    <span
      className={`inline-flex items-center gap-[4px] select-none ${className}`.trim()}
    >
      <span className="sr-only">Qevoras</span>
      <img
        src="/assets/images/navbar-logo.png"
        alt=""
        aria-hidden="true"
        width={isNavbar ? 34 : 38}
        height={isNavbar ? 34 : 38}
        decoding="async"
        fetchPriority={isNavbar ? "high" : undefined}
        className={
          isNavbar
            ? "w-[32px] h-[32px] sm:w-[34px] sm:h-[34px] object-contain shrink-0 transition-transform duration-200 group-hover:scale-105"
            : "w-[36px] h-[36px] object-contain shrink-0 transition-transform duration-200 hover:scale-105"
        }
      />
      <span
        aria-hidden="true"
        className={
          isNavbar
            ? "font-sans font-light text-[25px] sm:text-[27px] tracking-[-0.02em] leading-none -ml-[1px]"
            : "font-serif text-[28px] text-[var(--ink)] tracking-[-0.015em] leading-none -ml-[1px]"
        }
      >
        evoras
      </span>
    </span>
  );
}

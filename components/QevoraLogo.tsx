import React from "react";
import Image from "next/image";

interface QevoraLogoProps {
  compact?: boolean;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const FULL_HEIGHT_CLASS: Record<NonNullable<QevoraLogoProps["size"]>, string> = {
  sm: "h-8 w-auto",
  md: "h-9 sm:h-10 w-auto",
  lg: "h-11 sm:h-12 w-auto",
};

const COMPACT_SIZE: Record<NonNullable<QevoraLogoProps["size"]>, number> = {
  sm: 32,
  md: 40,
  lg: 48,
};

export function QevoraLogo({
  compact = false,
  priority = false,
  size = "md",
  className = "",
}: QevoraLogoProps) {
  if (compact) {
    const px = COMPACT_SIZE[size];
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <Image
          src="/brand/qevora-mark.png"
          alt="QEVORA Technologies"
          width={px}
          height={px}
          priority={priority}
          className="object-contain"
        />
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <Image
        src="/brand/qevora-logo-full.png"
        alt="QEVORA Technologies"
        width={814}
        height={205}
        priority={priority}
        className={`${FULL_HEIGHT_CLASS[size]} object-contain`}
      />
    </span>
  );
}

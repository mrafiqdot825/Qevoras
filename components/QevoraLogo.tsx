import React from "react";
import Image from "next/image";

interface QevoraLogoProps {
  compact?: boolean;
  priority?: boolean;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const MARK_SIZE: Record<NonNullable<QevoraLogoProps["size"]>, number> = {
  sm: 32,
  md: 40,
  lg: 48,
};

const WORDMARK_CLASSES: Record<
  NonNullable<QevoraLogoProps["size"]>,
  { title: string; sub: string; gap: string }
> = {
  sm: {
    title: "text-[17px] tracking-[0.18em]",
    sub: "text-[8px] tracking-[0.42em]",
    gap: "gap-2.5",
  },
  md: {
    title: "text-[20px] sm:text-[22px] tracking-[0.18em]",
    sub: "text-[8.5px] sm:text-[9px] tracking-[0.46em]",
    gap: "gap-3",
  },
  lg: {
    title: "text-[24px] sm:text-[26px] tracking-[0.18em]",
    sub: "text-[9.5px] sm:text-[10px] tracking-[0.48em]",
    gap: "gap-3.5",
  },
};

export function QevoraLogo({
  compact = false,
  priority = false,
  size = "md",
  className = "",
}: QevoraLogoProps) {
  const px = MARK_SIZE[size];

  if (compact) {
    return (
      <span className={`inline-flex items-center select-none ${className}`}>
        <Image
          src="/brand/qevora-mark.png"
          alt="QEVORAS Technologies"
          width={px}
          height={px}
          priority={priority}
          className="object-contain"
        />
      </span>
    );
  }

  const styles = WORDMARK_CLASSES[size];

  return (
    <span className={`inline-flex items-center ${styles.gap} select-none ${className}`}>
      <Image
        src="/brand/qevora-mark.png"
        alt="QEVORAS mark"
        width={px}
        height={px}
        priority={priority}
        className="shrink-0 object-contain"
      />
      <span className="flex flex-col leading-none">
        <span
          className={`inline-flex items-baseline font-display font-bold text-white ${styles.title}`}
        >
          <span>QEVOR</span>
          {/* Signature stylized A with electric-violet inner triangle matching brand identity */}
          <span className="relative inline-flex items-baseline">
            <span>A</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute left-[44%] bottom-[2px] -translate-x-1/2 h-0 w-0 border-l-[3.5px] border-r-[3.5px] border-b-[6px] border-l-transparent border-r-transparent border-b-[#762BFF]"
            />
          </span>
          <span>S</span>
        </span>
        <span
          className={`mt-1.5 font-sans font-normal uppercase text-[#D8D8E4] ${styles.sub}`}
        >
          TECHNOLOGIES
        </span>
      </span>
    </span>
  );
}

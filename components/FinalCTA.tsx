import React from "react";
import Link from "next/link";
import { Icon } from "./icons";
import { Reveal } from "./Reveal";

interface FinalCTAProps {
  headline?: string;
  description?: string;
  ctaLabel?: string;
}

export function FinalCTA({
  headline = "Have an Idea? Let's Engineer What's Next.",
  description = "Whether you're launching a new product, transforming your business, or exploring the possibilities of AI, we're ready to help.",
  ctaLabel = "Start a Project",
}: FinalCTAProps) {
  return (
    <section className="relative py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.1] bg-[#101020] px-6 py-16 text-center sm:px-12 lg:px-20 lg:py-24">
            {/* Subtle violet-blue radial illumination */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-32 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-40 blur-[120px]"
              style={{
                background:
                  "radial-gradient(circle, rgba(118,43,255,0.65) 0%, rgba(38,123,255,0.45) 55%, transparent 75%)",
              }}
            />

            {/* Precision grid & orbital graphic accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
            />
            <svg
              aria-hidden="true"
              viewBox="0 0 800 320"
              fill="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
            >
              <circle cx="400" cy="340" r="240" stroke="url(#cta-arc)" strokeWidth="1" />
              <circle
                cx="400"
                cy="340"
                r="320"
                stroke="url(#cta-arc)"
                strokeWidth="1"
                strokeDasharray="4 8"
              />
              <defs>
                <linearGradient id="cta-arc" x1="80" y1="340" x2="720" y2="340" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#762BFF" stopOpacity="0" />
                  <stop offset="0.5" stopColor="#A879FF" />
                  <stop offset="1" stopColor="#267BFF" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>

            <div className="relative z-10 mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#762BFF]/35 bg-[#762BFF]/10 px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8ADFF]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#762BFF]" />
                Partner With QEVORAS
              </span>

              <h2 className="mt-6 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
                {headline}
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#A5A5B5] sm:text-lg">
                {description}
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link
                  href="/contact"
                  className="btn-primary w-full sm:w-auto rounded-none px-8 py-4 text-[15px]"
                >
                  <span>{ctaLabel}</span>
                  <Icon name="arrowRight" size={18} />
                </Link>
                <Link
                  href="/work"
                  className="btn-secondary w-full sm:w-auto rounded-none px-7 py-4 text-[15px]"
                >
                  <span>Explore Our Work</span>
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

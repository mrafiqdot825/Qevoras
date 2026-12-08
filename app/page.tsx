import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { HeroVisual } from "@/components/HeroVisual";
import { FinalCTA } from "@/components/FinalCTA";
import { Reveal } from "@/components/Reveal";
import { APPROACH_STEPS, CAPABILITIES, WHY_QEVORA } from "@/lib/data";

export default function HomePage() {
  return (
    <div className="relative overflow-hidden">
      {/* =====================================================================
          SECTION 1: HERO
      ===================================================================== */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28">
        {/* Subtle top atmospheric glow + grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-45 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full opacity-25 blur-[130px]"
          style={{
            background: "radial-gradient(circle, #762BFF 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-10">
            {/* Left: Editorial Headline & CTAs */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.1] bg-[#101020]/90 px-3.5 py-1.5 backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#762BFF] to-[#267BFF]" />
                <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#C8ADFF]">
                  Evolving Intelligence · Engineering the Future
                </span>
              </div>

              <h1 className="mt-7 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[58px] lg:leading-[1.06]">
                Engineering the Future of{" "}
                <span className="text-gradient-accent">Intelligent Technology.</span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A5A5B5] sm:text-lg lg:text-[19px] lg:leading-[1.65]">
                We build powerful digital products, intelligent AI solutions, and scalable software
                systems that help businesses move forward.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
                <Link
                  href="/contact"
                  className="btn-primary rounded-none px-7 py-4 text-[15px]"
                >
                  <span>Let&apos;s Build Together</span>
                  <Icon name="arrowRight" size={18} />
                </Link>
                <Link
                  href="/services"
                  className="btn-secondary rounded-none px-7 py-4 text-[15px]"
                >
                  <span>Explore Our Services</span>
                </Link>
              </div>

              {/* Subtle Enterprise Credibility Bar */}
              <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/[0.08] pt-8 max-w-md">
                <div>
                  <p className="font-display text-2xl font-semibold text-white">AI-First</p>
                  <p className="mt-1 text-xs text-[#6E6E82]">Production Systems</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-white">Global</p>
                  <p className="mt-1 text-xs text-[#6E6E82]">Enterprise Delivery</p>
                </div>
                <div>
                  <p className="font-display text-2xl font-semibold text-white">End-to-End</p>
                  <p className="mt-1 text-xs text-[#6E6E82]">Strategy to Scale</p>
                </div>
              </div>
            </div>

            {/* Right: Bespoke 3D Neural & Orbital Architecture Visual */}
            <div className="lg:col-span-6">
              <HeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 2: TRUST / CAPABILITIES BAND
      ===================================================================== */}
      <section className="relative border-y border-white/[0.07] bg-[#101020]/50">
        <div className="mx-auto max-w-7xl px-6 py-7 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
            {CAPABILITIES.map((cap) => (
              <div
                key={cap.label}
                className="group flex items-center gap-3 text-[#A5A5B5] transition-colors hover:text-white"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-[#080810] text-[#A879FF] transition-colors group-hover:border-[#762BFF]/50 group-hover:text-white">
                  <Icon name={cap.icon} size={16} />
                </span>
                <span className="font-display text-[14px] font-medium tracking-wide">
                  {cap.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 3: OUR APPROACH ("From Ideas to Intelligent Solutions.")
      ===================================================================== */}
      <section id="approach" className="relative py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                Our Approach
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl">
                From Ideas to Intelligent Solutions.
              </h2>
              <p className="mt-4 text-base text-[#A5A5B5] sm:text-lg">
                A disciplined, transparent four-stage engineering lifecycle designed to de-risk
                complexity and accelerate delivery.
              </p>
            </div>
          </Reveal>

          {/* Horizontal Connected Timeline */}
          <div className="relative mt-16">
            {/* Desktop horizontal connector line */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-7 left-0 right-0 hidden h-px bg-gradient-to-r from-[#762BFF]/60 via-[#267BFF]/60 to-[#762BFF]/20 lg:block"
            />

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {APPROACH_STEPS.map((step, idx) => (
                <Reveal key={step.number} delayMs={idx * 80}>
                  <div className="relative flex flex-col">
                    {/* Step Node */}
                    <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#762BFF]/40 bg-[#101020] font-mono text-sm font-semibold text-white shadow-[0_0_24px_-6px_rgba(118,43,255,0.5)]">
                      {step.number}
                    </div>

                    <h3 className="mt-6 font-display text-xl font-semibold text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-[#A5A5B5]">
                      {step.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 4: WHY QEVORAS ("Why Businesses Choose QEVORAS.")
      ===================================================================== */}
      <section
        id="why-qevoras"
        className="relative py-24 lg:py-32 border-t border-white/[0.06] bg-[#101020]/35"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Sticky Editorial Left Column */}
            <Reveal className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                The QEVORAS Standard
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:leading-[1.12]">
                Why Businesses Choose QEVORAS.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#A5A5B5]">
                We don&apos;t ship disposable prototypes. We partner with ambitious leaders to
                architect intelligent, secure, and enduring software platforms.
              </p>

              <div className="mt-8 rounded-2xl border border-white/[0.08] bg-[#101020]/70 p-5">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A879FF]">
                  Enterprise Commitment
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#A5A5B5]">
                  Senior-led squads, clean documentation, transparent velocity, and architecture
                  built for long-term ownership.
                </p>
              </div>
            </Reveal>

            {/* Right: 6 Differentiators Editorial Grid */}
            <div className="lg:col-span-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_QEVORA.map((item, idx) => (
                <Reveal key={item.number} delayMs={idx * 60}>
                  <div className="surface-card h-full rounded-2xl p-6 sm:p-7">
                    <span className="font-mono text-xs tracking-[0.18em] text-[#762BFF]">
                      {item.number}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#A5A5B5]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          SECTION 5: FINAL CTA
      ===================================================================== */}
      <FinalCTA />
    </div>
  );
}

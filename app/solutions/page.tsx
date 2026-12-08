import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { FinalCTA } from "@/components/FinalCTA";
import { Reveal } from "@/components/Reveal";
import { SOLUTIONS } from "@/lib/data";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Business-focused technology solutions by QEVORAS Technologies: AI-Powered Business Solutions, Digital Transformation, Enterprise Software, Intelligent Automation, and SaaS Product Development.",
};

export default function SolutionsPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Page Hero */}
      <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
              Solutions by Business Need
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Engineered for{" "}
              <span className="text-gradient-accent">Measurable Business Impact.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5B5] sm:text-lg">
              Every organization faces distinct inflection points—from launching a new SaaS
              category to modernizing enterprise infrastructure with AI. Our solutions map directly
              to commercial outcomes.
            </p>
          </div>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="border-t border-white/[0.07] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          {SOLUTIONS.map((sol, idx) => (
            <Reveal key={sol.id} delayMs={idx * 40}>
              <article
                id={sol.id}
                className="scroll-mt-28 surface-card rounded-3xl p-7 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Left: Narrative */}
                  <div className="lg:col-span-7">
                    <span className="inline-flex items-center rounded-full border border-[#762BFF]/35 bg-[#762BFF]/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8ADFF]">
                      {sol.badge}
                    </span>

                    <h2 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {sol.title}
                    </h2>
                    <p className="mt-3 text-base leading-relaxed text-[#A5A5B5]">{sol.summary}</p>

                    <div className="mt-7 grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/[0.07] bg-[#0B0B16]/80 p-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E6E82]">
                          The Challenge
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#A5A5B5]">
                          {sol.challenge}
                        </p>
                      </div>
                      <div className="rounded-2xl border border-[#762BFF]/25 bg-[#762BFF]/[0.06] p-5">
                        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#C8ADFF]">
                          QEVORAS Approach
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-white/90">
                          {sol.approach}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Right: Deliverables & KPIs */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.07] bg-[#0B0B16]/90 p-6">
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                        Key Deliverables
                      </h3>
                      <ul className="mt-4 space-y-3">
                        {sol.deliverables.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-[#A5A5B5]"
                          >
                            <Icon
                              name="check"
                              size={16}
                              className="mt-0.5 shrink-0 text-[#267BFF]"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="border-t border-white/[0.07] pt-5">
                      <div className="grid grid-cols-2 gap-4">
                        {sol.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-display text-2xl font-bold text-white">{m.value}</p>
                            <p className="mt-0.5 text-xs text-[#6E6E82]">{m.label}</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-6">
                        <Link
                          href={`/contact?service=${encodeURIComponent(sol.title)}`}
                          className="btn-secondary w-full rounded-none px-5 py-3 text-sm"
                        >
                          <span>Architect This Solution</span>
                          <Icon name="arrowRight" size={16} />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

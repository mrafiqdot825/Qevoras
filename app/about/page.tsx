import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { AboutVisual } from "@/components/AboutVisual";
import { FinalCTA } from "@/components/FinalCTA";
import { Reveal } from "@/components/Reveal";
import { TEAM_MEMBERS } from "@/lib/data";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover QEVORAS Technologies — our mission, vision, core values, engineering philosophy, and leadership team.",
};

const CORE_VALUES = [
  {
    number: "01",
    title: "Engineering Rigor",
    description:
      "We write clean, typed, maintainable systems engineered to withstand real-world scale—not fragile shortcuts.",
  },
  {
    number: "02",
    title: "Purposeful Intelligence",
    description:
      "We apply AI where it creates genuine operational leverage, measurable accuracy, and superior user experiences.",
  },
  {
    number: "03",
    title: "Radical Clarity",
    description:
      "Transparent roadmaps, direct communication with senior engineers, and clear commercial alignment at every milestone.",
  },
  {
    number: "04",
    title: "Long-Term Ownership",
    description:
      "We design architecture as if we will operate it for the next decade—prioritizing security, observability, and clean handoffs.",
  },
];

const PHILOSOPHY_PILLARS = [
  {
    title: "Architecture Before Code",
    detail:
      "Every engagement begins with data modeling, threat modeling, and system boundaries so velocity accelerates rather than stalls.",
  },
  {
    title: "Evaluation-Driven AI",
    detail:
      "AI features are tested against deterministic benchmarks, citation fidelity metrics, and latency budgets before reaching production.",
  },
  {
    title: "Craft as a Competitive Moat",
    detail:
      "Sub-second responsiveness, accessible interfaces, and visual precision directly elevate trust with enterprise buyers.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Page Hero */}
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-28">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                About QEVORAS Technologies
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
                Technology With Purpose.{" "}
                <span className="text-gradient-accent">Innovation Without Limits.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#A5A5B5] sm:text-lg">
                QEVORAS Technologies is an independent global technology partner founded to bridge
                the gap between visionary business strategy and world-class software &amp; AI
                engineering.
              </p>
              <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#6E6E82]">
                We work alongside founders, product leaders, and enterprise executives across
                continents to architect intelligent platforms, SaaS ecosystems, mobile products,
                and automated workflows that stand the test of scale.
              </p>
            </div>
            <div className="lg:col-span-5">
              <AboutVisual />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="border-t border-white/[0.07] bg-[#101020]/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <div className="surface-card h-full rounded-3xl p-8 sm:p-10">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#762BFF]" />
                  Our Mission
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Engineer Intelligent Systems That Move Businesses Forward.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#A5A5B5]">
                  To empower startups, SMEs, and global enterprises with resilient software,
                  applied artificial intelligence, and human-centered digital products—delivered
                  with unmatched architectural clarity and speed.
                </p>
              </div>
            </Reveal>

            <Reveal delayMs={100}>
              <div className="surface-card h-full rounded-3xl p-8 sm:p-10">
                <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#75B0FF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#267BFF]" />
                  Our Vision
                </span>
                <h2 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
                  Become the Trusted Global Standard for AI-Native Engineering.
                </h2>
                <p className="mt-4 text-[15px] leading-relaxed text-[#A5A5B5]">
                  A world where every ambitious organization—regardless of size or geography—can
                  harness enterprise-grade intelligence, clean software foundations, and seamless
                  digital experiences without compromise.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="border-t border-white/[0.07] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                Core Values
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Principles That Guide Every Decision.
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_VALUES.map((val, idx) => (
              <Reveal key={val.number} delayMs={idx * 70}>
                <div className="surface-card h-full rounded-2xl p-6 sm:p-7">
                  <span className="font-mono text-xs tracking-[0.2em] text-[#762BFF]">
                    {val.number}
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-white">
                    {val.title}
                  </h3>
                  <p className="mt-3 text-[14.5px] leading-relaxed text-[#A5A5B5]">
                    {val.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Engineering Philosophy */}
      <section className="border-t border-white/[0.07] bg-[#101020]/35 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                Engineering Philosophy
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Built for Velocity Today and Resilience Tomorrow.
              </h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#A5A5B5]">
                Great software feels effortless to the user because immense discipline went into
                what lies beneath. Our engineering culture pairs deep architectural thinking with
                pragmatic, milestone-driven execution.
              </p>
              <div className="mt-8">
                <Link href="/services" className="btn-secondary rounded-none px-6 py-3.5 text-sm">
                  <span>Explore Our Capabilities</span>
                  <Icon name="arrowRight" size={16} />
                </Link>
              </div>
            </Reveal>

            <div className="lg:col-span-7 space-y-5">
              {PHILOSOPHY_PILLARS.map((pillar, idx) => (
                <Reveal key={pillar.title} delayMs={idx * 80}>
                  <div className="surface-card rounded-2xl p-6 sm:p-7">
                    <div className="flex items-start gap-4">
                      <span className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[#762BFF]/40 bg-[#762BFF]/15 text-[#C8ADFF]">
                        <Icon name="check" size={16} />
                      </span>
                      <div>
                        <h3 className="font-display text-lg font-semibold text-white">
                          {pillar.title}
                        </h3>
                        <p className="mt-2 text-[14.5px] leading-relaxed text-[#A5A5B5]">
                          {pillar.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership & Team */}
      <section id="team" className="border-t border-white/[0.07] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal>
            <div className="max-w-2xl">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                Leadership
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Senior Builders Behind Every System.
              </h2>
              <p className="mt-4 text-base text-[#A5A5B5]">
                Our leadership team remains hands-on across architecture, AI research, and product
                design—ensuring every partner benefits directly from principal-level expertise.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.name} delayMs={idx * 70}>
                <div className="surface-card flex h-full flex-col justify-between rounded-2xl p-6">
                  <div>
                    {/* Architectural Monogram Avatar Placeholder */}
                    <div className="relative flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-[#762BFF]/30 via-[#141428] to-[#267BFF]/25">
                      <span className="font-display text-lg font-semibold tracking-wider text-white">
                        {member.initials}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold text-white">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#A879FF]">{member.role}</p>
                    <p className="mt-3 text-[13.5px] leading-relaxed text-[#A5A5B5]">
                      {member.bio}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-white/[0.06] pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6E6E82]">
                      {member.focus}
                    </span>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Governance & Legal Anchor */}
      <section id="governance" className="border-t border-white/[0.06] py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-2xl border border-white/[0.07] bg-[#101020]/50 p-6 sm:p-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-base font-semibold text-white">
                Security, Privacy &amp; Governance
              </h3>
              <p className="mt-1 text-sm text-[#A5A5B5]">
                All client engagements are protected under strict NDA, full IP transfer, and modern
                data privacy standards.
              </p>
            </div>
            <Link
              href="/contact"
              className="btn-secondary shrink-0 rounded-none px-5 py-2.5 text-sm"
            >
              Request Security Brief
            </Link>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

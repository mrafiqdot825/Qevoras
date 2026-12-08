import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { Icon } from "@/components/icons";
import { FinalCTA } from "@/components/FinalCTA";
import { Reveal } from "@/components/Reveal";
import { SERVICES } from "@/lib/data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore QEVORAS Technologies' full-spectrum services: Custom Software Development, AI & AI Agents, Web & Mobile Apps, SaaS Engineering, and Workflow Automation.",
};

export default function ServicesPage() {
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
              Engineering Services
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              What We <span className="text-gradient-accent">Engineer.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5B5] sm:text-lg">
              Six specialized engineering practices united under one standard: scalable
              architecture, AI-native intelligence, and refined product craft built for global
              reliability.
            </p>
          </div>

          {/* Quick Anchor Nav */}
          <div className="mt-10 flex flex-wrap gap-2.5">
            {SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="rounded-none border border-white/[0.12] bg-[#101020]/80 px-4 py-2 text-xs font-medium text-[#A5A5B5] transition-all hover:border-[#762BFF]/50 hover:text-white"
              >
                <span className="mr-2 font-mono text-[#762BFF]">{service.number}</span>
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Blocks */}
      <section className="border-t border-white/[0.07] py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          {SERVICES.map((service) => (
            <Reveal key={service.id}>
              <article
                id={service.id}
                className="scroll-mt-28 surface-card rounded-3xl p-7 sm:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
                  {/* Left: Overview & Capabilities */}
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-4">
                      <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#762BFF]/35 bg-[#762BFF]/15 text-[#C8ADFF]">
                        <Icon name={service.icon} size={22} />
                      </span>
                      <span className="font-mono text-xs tracking-[0.2em] text-[#A879FF]">
                        SERVICE {service.number}
                      </span>
                    </div>

                    <h2 className="mt-5 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {service.title}
                    </h2>
                    <p className="mt-4 text-[15.5px] leading-relaxed text-[#A5A5B5]">
                      {service.fullDescription}
                    </p>

                    {/* Core Capabilities */}
                    <div className="mt-7">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/80">
                        Core Capabilities
                      </h3>
                      <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        {service.capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2.5 text-sm text-[#A5A5B5]"
                          >
                            <Icon
                              name="check"
                              size={16}
                              className="mt-0.5 shrink-0 text-[#762BFF]"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Service CTA */}
                    <div className="mt-8">
                      <Link
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="btn-primary rounded-none px-6 py-3 text-sm"
                      >
                        <span>Discuss {service.title.split(" ")[0]} Project</span>
                        <Icon name="arrowRight" size={16} />
                      </Link>
                    </div>
                  </div>

                  {/* Right: Tech Stack & Industry Use Cases */}
                  <div className="lg:col-span-5 flex flex-col justify-between gap-6 rounded-2xl border border-white/[0.07] bg-[#0B0B16]/85 p-6">
                    <div>
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A879FF]">
                        Technology Stack
                      </h3>
                      <div className="mt-3.5 flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-white/85"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="border-t border-white/[0.07] pt-5">
                      <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#75B0FF]">
                        Industry Use Cases
                      </h3>
                      <div className="mt-4 space-y-4">
                        {service.useCases.map((uc) => (
                          <div key={uc.industry}>
                            <p className="text-sm font-semibold text-white">{uc.industry}</p>
                            <p className="mt-1 text-[13.5px] leading-relaxed text-[#A5A5B5]">
                              {uc.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <FinalCTA
        headline="Need a Custom Engineering Architecture?"
        description="Share your technical goals and constraints. Our architects will propose a clear roadmap, timeline, and delivery model."
      />
    </div>
  );
}

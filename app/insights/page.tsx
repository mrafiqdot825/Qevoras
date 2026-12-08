import type { Metadata } from "next";
import React from "react";
import { InsightsList } from "@/components/InsightsList";
import { FinalCTA } from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Insights & Engineering Blog",
  description:
    "Technical essays, AI architecture blueprints, and product engineering perspectives from QEVORAS Technologies.",
};

export default function InsightsPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="relative pt-36 pb-14 lg:pt-44 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
              Insights / Blog
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Engineering Perspectives on{" "}
              <span className="text-gradient-accent">AI &amp; Modern Software.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5B5] sm:text-lg">
              Deep dives into production RAG systems, multi-agent architectures, modular SaaS
              foundations, and high-craft product engineering.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.07] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <InsightsList />
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

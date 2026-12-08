import type { Metadata } from "next";
import React from "react";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { FinalCTA } from "@/components/FinalCTA";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Explore QEVORAS Technologies' portfolio of AI platforms, SaaS applications, mobile products, and FinTech solutions including JobPsych, QRLab, HisaabKitab, and Readora AI.",
};

export default function WorkPage() {
  return (
    <div className="relative overflow-hidden">
      {/* Page Hero */}
      <section className="relative pt-36 pb-14 lg:pt-44 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
              Our Work / Portfolio
            </span>
            <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[54px] lg:leading-[1.08]">
              Turning Ideas Into{" "}
              <span className="text-gradient-accent">Digital Products.</span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-[#A5A5B5] sm:text-lg">
              A closer look at the intelligent platforms, mobile experiences, and scalable SaaS
              products engineered by QEVORAS Technologies.
            </p>
          </div>
        </div>
      </section>

      {/* Filterable Grid */}
      <section className="border-t border-white/[0.07] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <PortfolioGrid />
        </div>
      </section>

      <FinalCTA
        headline="Have a Product Vision Ready to Build?"
        description="Let's architect your next flagship application with the same precision, speed, and engineering craft."
      />
    </div>
  );
}

import type { Metadata } from "next";
import React, { Suspense } from "react";
import { ContactForm } from "@/components/ContactForm";
import { Icon } from "@/components/icons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Partner with QEVORAS Technologies. Share your project requirements for AI solutions, custom software, SaaS platforms, or mobile apps.",
};

export default function ContactPage() {
  return (
    <div className="relative overflow-hidden">
      <section className="relative pt-36 pb-24 lg:pt-44 lg:pb-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left: Direct Contact Info & What Happens Next */}
            <div className="lg:col-span-5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                Contact QEVORAS
              </span>
              <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
                Let&apos;s Engineer{" "}
                <span className="text-gradient-accent">What&apos;s Next.</span>
              </h1>
              <p className="mt-5 text-base leading-relaxed text-[#A5A5B5]">
                Whether you&apos;re launching an AI-native product, scaling a SaaS platform, or
                automating enterprise workflows, our senior team is ready to collaborate.
              </p>

              {/* Contact Info Cards */}
              <div className="mt-9 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#101020]/70 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#762BFF]/35 bg-[#762BFF]/15 text-[#C8ADFF]">
                    <Icon name="mail" size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                      Direct Inquiries
                    </p>
                    <a
                      href="mailto:info@qevoras.com"
                      className="mt-1 block text-sm font-semibold text-white hover:text-[#C8ADFF]"
                    >
                      info@qevoras.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#101020]/70 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#267BFF]/35 bg-[#267BFF]/15 text-[#8EC2FF]">
                    <Icon name="clock" size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                      Response Time
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Under 24 Business Hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#101020]/70 p-5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-[#A879FF]">
                    <Icon name="mapPin" size={18} />
                  </span>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                      Global Delivery
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">
                      Serving North America, Europe, MENA &amp; APAC
                    </p>
                  </div>
                </div>
              </div>

              {/* 3-Step Next Process */}
              <div className="mt-9 border-t border-white/[0.08] pt-8">
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A879FF]">
                  What Happens Next
                </p>
                <ol className="mt-4 space-y-3 text-sm text-[#A5A5B5]">
                  <li className="flex gap-3">
                    <span className="font-mono text-xs text-[#762BFF]">01</span>
                    <span>A principal architect reviews your brief &amp; technical goals.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-xs text-[#762BFF]">02</span>
                    <span>We schedule a focused 30-minute discovery &amp; architecture call.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-mono text-xs text-[#762BFF]">03</span>
                    <span>You receive a clear roadmap, technical proposal, and timeline.</span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Right: Interactive Contact Form */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="surface-card h-[580px] rounded-3xl p-8 animate-pulse bg-[#101020]/60" />
                }
              >
                <ContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

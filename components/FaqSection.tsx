"use client";

import { useState } from "react";
import { ChevronDown, Mail, ArrowRight, Sparkles } from "lucide-react";
import { GlassTransitionLink } from "./GlassTransitionLink";
import { QEVORAS_FAQS } from "../data/faqs";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = QEVORAS_FAQS;

  return (
    <section
      id="faq"
      className="py-16 md:py-24 relative scroll-mt-24"
      style={{
        paddingLeft: "clamp(20px, 6vw, 120px)",
        paddingRight: "clamp(20px, 6vw, 120px)",
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Editorial Intro + Direct Support Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold tracking-widest text-[#8a7f83] uppercase">
                Commonly Asked Questions
              </p>
              <h2
                className="font-serif font-normal text-[#1d1a1c] leading-tight"
                style={{ fontSize: "clamp(28px, 2.8vw, 42px)" }}
              >
                Clear answers, without the jargon.
              </h2>
              <p className="text-sm sm:text-base text-[#5c5156] leading-relaxed">
                Everything you need to know about Qevoras, vector exports,
                commercial licensing, and on-device privacy.
              </p>
            </div>

            {/* Twilight-Mauve Support Card */}
            <div
              className="rounded-[22px] p-6 text-white shadow-[0_20px_48px_rgba(74,15,58,0.18)] space-y-4 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(145deg, #4b3944 0%, #4a0f3a 100%)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute -right-10 -bottom-10 w-36 h-36 rounded-full bg-[#f39419]/20 blur-2xl pointer-events-none"
              />

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 border border-white/20 text-[11px] font-semibold">
                <Sparkles className="w-3 h-3 text-[#f7c325]" aria-hidden="true" />
                <span>Still have questions?</span>
              </div>

              <div className="space-y-1">
                <h3 className="font-serif text-2xl text-white">
                  Talk to the Qevoras team
                </h3>
                <p className="text-xs text-white/80 leading-relaxed">
                  Reach out for custom requests, Pro early access, or enterprise
                  licensing.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <GlassTransitionLink
                  href="/contact"
                  transitionLabel="Contact Us"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f39419] hover:bg-[#df8410] text-white text-xs font-semibold shadow-sm transition-colors"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </GlassTransitionLink>

                <a
                  href="mailto:info@qevoras.com"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white/12 hover:bg-white/20 border border-white/20 text-white text-xs font-medium transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#f7d9c6]" aria-hidden="true" />
                  <span>info@qevoras.com</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Numbered Frosted Accordion Cards */}
          <div className="lg:col-span-8 space-y-3.5">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const num = String(idx + 1).padStart(2, "0");

              return (
                <div
                  key={idx}
                  className={`relative rounded-[18px] border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? "bg-white/96 border-[#1d1a1c]/12 shadow-[0_18px_44px_rgba(110,60,50,0.13)]"
                      : "bg-white/75 hover:bg-white/92 border-[#1d1a1c]/8 shadow-[0_6px_20px_rgba(110,60,50,0.05)]"
                  }`}
                >
                  {/* Active Left Sunset Orange Bar */}
                  <div
                    className={`absolute top-0 bottom-0 left-0 w-1 bg-[#f39419] transition-opacity duration-300 ${
                      isOpen ? "opacity-100" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />

                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="w-full py-5 px-5 sm:px-7 flex items-center justify-between text-left gap-4 transition-colors select-none group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#1d1a1c]"
                  >
                    <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                      <span
                        className={`w-8 h-8 rounded-[10px] font-mono text-xs font-bold inline-flex items-center justify-center shrink-0 transition-colors duration-300 ${
                          isOpen
                            ? "bg-[#f39419] text-white shadow-xs"
                            : "bg-[#fdf4ee] text-[#8a7f83] group-hover:bg-[#f7d9c6] group-hover:text-[#1d1a1c]"
                        }`}
                      >
                        {num}
                      </span>
                      <span className="font-serif text-lg sm:text-xl text-[#1d1a1c] group-hover:text-[#4a0f3a] transition-colors leading-snug">
                        {faq.q}
                      </span>
                    </div>

                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                        isOpen
                          ? "rotate-180 bg-[#1d1a1c] text-white shadow-xs"
                          : "bg-[#fdf4ee] text-[#5c5156] group-hover:bg-[#f7d9c6]"
                      }`}
                    >
                      <ChevronDown className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </button>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-5 sm:px-7 pb-6 pt-1 sm:pl-[76px] text-sm sm:text-base text-[#5c5156] leading-relaxed">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

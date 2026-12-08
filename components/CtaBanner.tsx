"use client";

import { useEffect, useRef, useState } from "react";
import { ShieldCheck, X, Sparkles, ArrowRight } from "lucide-react";
import { LeafSpray, BotanicalBranch } from "./icons";
import { Button } from "./ui/Button";
import { GlassTransitionLink } from "./GlassTransitionLink";

export function CtaBanner() {
  const [isComingSoonOpen, setIsComingSoonOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isComingSoonOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsComingSoonOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      triggerRef.current?.focus();
    };
  }, [isComingSoonOpen]);

  return (
    <section
      id="download"
      className="py-20 relative overflow-hidden scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Wide Pastel Editorial Banner Card */}
        <div className="relative rounded-none bg-gradient-to-br from-[var(--bg-surface)] via-[var(--peach-light)] to-[var(--butter-light)] p-8 sm:p-14 md:p-16 overflow-hidden shadow-[0_20px_48px_rgba(74,15,58,0.08)] border border-[var(--border-subtle)]">
          {/* Soft background pastel blobs and botanical flourishes */}
          <div className="absolute top-0 right-10 w-80 h-80 bg-[var(--peach)]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-10 w-80 h-80 bg-[var(--lavender)]/35 rounded-full blur-3xl pointer-events-none" />
          <div className="hidden lg:block absolute -top-8 -right-8 opacity-25 pointer-events-none">
            <LeafSpray className="w-64 h-64" />
          </div>
          <div className="hidden lg:block absolute -bottom-10 right-1/3 opacity-20 pointer-events-none -scale-x-100">
            <BotanicalBranch className="w-48 h-48" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Copy & CTAs */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              {/* Signature Roman + Italic Headline */}
              <h2 className="h2-editorial font-bold text-[var(--ink)] leading-tight">
                Ready to create, <br />
                <span className="italic font-normal text-[var(--plum)]">
                  beautiful QR codes?
                </span>
              </h2>

              <p className="text-base sm:text-lg text-[var(--ink-muted)] max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Download Qevoras today for your Android device. Fast, free, and
                completely offline. Zero subscriptions, zero tracking redirects,
                and infinite vector SVG exports.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Button
                  ref={triggerRef}
                  type="button"
                  variant="primary"
                  size="xl"
                  onClick={() => setIsComingSoonOpen(true)}
                  className="w-full sm:w-auto shadow-xl"
                  icon={
                    <svg
                      className="w-5 h-5 fill-current text-white"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M3.609 1.814L13.792 12 3.61 22.186a2.007 2.007 0 0 1-.61-1.464V3.278c0-.575.228-1.096.609-1.464zm11.602 11.602l2.454 2.455-12.784 7.377 10.33-9.832zm2.454-2.832l-2.454 2.454L4.881.756l12.784 7.828zm1.092 1.092l2.84 1.737c.799.489.799 1.287 0 1.776l-2.84 1.737-1.996-1.996 1.996-1.654z" />
                    </svg>
                  }
                >
                  Download From Play Store
                </Button>
              </div>

              <div className="flex items-center justify-center lg:justify-start gap-3 pt-2 text-xs text-[var(--ink-muted)]">
                <span className="flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-4 h-4 text-[var(--leaf)]" />
                  Verified Safe & Clean
                </span>
                <span>•</span>
                <span>Requires Android 8.0+</span>
                <span>•</span>
                <span>Free & Open Source</span>
              </div>
            </div>

            {/* Right Graphic Preview - Google Play Feature Graphic */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative group max-w-sm sm:max-w-md w-full">
                <img
                  src="/assets/images/play-store-feature-graphic.png"
                  alt="Qevoras Official Google Play Store Feature Banner — Free 3D and Vector QR Maker"
                  className="w-full h-auto object-contain block shadow-2xl transition-transform duration-300 group-hover:scale-[1.02]"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Coming Soon Modal Popup */}
      {isComingSoonOpen && (
        <div
          className="fixed inset-0 z-[95] flex items-center justify-center p-4 bg-[#1A1416]/55 backdrop-blur-sm"
          onClick={() => setIsComingSoonOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="playstore-coming-soon-title"
            aria-describedby="playstore-coming-soon-desc"
            className="relative w-full max-w-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-none p-7 sm:p-9 shadow-[0_24px_60px_rgba(26,20,22,0.3)] text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setIsComingSoonOpen(false)}
              aria-label="Close coming soon popup"
              className="absolute top-4 right-4 w-9 h-9 inline-flex items-center justify-center bg-white hover:bg-[var(--bg-canvas)] text-[var(--ink-muted)] hover:text-[var(--ink)] border border-[var(--border-subtle)] rounded-none transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--plum)]"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[var(--lavender)] text-[var(--plum)] text-xs font-semibold uppercase tracking-wider mb-5">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Google Play Store</span>
            </div>

            <h3
              id="playstore-coming-soon-title"
              className="font-serif text-3xl sm:text-4xl font-bold text-[var(--ink)] leading-tight mb-3"
            >
              App is{" "}
              <span className="italic font-normal text-[var(--plum)]">
                coming soon.
              </span>
            </h3>

            <p
              id="playstore-coming-soon-desc"
              className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed mb-7"
            >
              Qevoras for Android is undergoing final polish before its Google
              Play Store release. In the meantime, you can design and export
              unlimited vector SVG &amp; 2048px PNG QR codes right here in the
              Live Web Studio.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <GlassTransitionLink
                href="#studio"
                transitionLabel="Interactive Studio"
                onBeforeNavigate={() => setIsComingSoonOpen(false)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-[var(--plum)] hover:bg-[var(--plum-hover)] text-white text-sm font-semibold rounded-none shadow-[0_8px_20px_rgba(74,15,58,0.2)] transition-all active:scale-[0.98]"
              >
                <span>Open Live Web Studio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </GlassTransitionLink>

              <button
                type="button"
                onClick={() => setIsComingSoonOpen(false)}
                className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3 bg-white hover:bg-[var(--bg-canvas)] text-[var(--ink)] border border-[var(--border-subtle)] text-sm font-medium rounded-none transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

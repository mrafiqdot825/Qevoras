"use client";

import { useEffect, useState } from "react";
import {
  ChevronRight,
  Sparkles,
  Globe,
  Wifi,
  Contact,
  Mail,
  Crown,
  ArrowUpRight,
} from "lucide-react";
import { GlassTransitionLink } from "./GlassTransitionLink";
import {
  getEventImpactOrigin,
  useGlassTransition,
} from "./GlassTransitionProvider";
import { usePremiumToast } from "./PremiumToastProvider";
import { GoogleDriveIcon } from "./icons";

interface RailFormatItem {
  id: string;
  indexLabel: string;
  tagline: string;
  title: string;
  subtitle: string;
  href: string;
  gradient: string;
  blobMid: string;
  blobDeep: string;
  isPro?: boolean;
  icon: "url" | "wifi" | "vcard" | "comms" | "drive";
}

const RAIL_ITEMS: RailFormatItem[] = [
  {
    id: "url",
    indexLabel: "01",
    tagline: "Direct Permanent Links",
    title: "Website URLs",
    subtitle: "Zero redirects · Never expires",
    href: "#studio",
    gradient: "linear-gradient(155deg, #4b3944 0%, #7d5865 52%, #e5a695 100%)",
    blobMid: "rgba(247, 185, 165, 0.55)",
    blobDeep: "rgba(74, 15, 58, 0.65)",
    icon: "url",
  },
  {
    id: "wifi",
    indexLabel: "02",
    tagline: "One-Tap Guest Access",
    title: "Wi-Fi Networks",
    subtitle: "WPA / WEP encoded 100% offline",
    href: "#studio",
    gradient: "linear-gradient(155deg, #1b3b2b 0%, #4b6e56 52%, #c9d8be 100%)",
    blobMid: "rgba(201, 216, 190, 0.58)",
    blobDeep: "rgba(27, 59, 43, 0.68)",
    icon: "wifi",
  },
  {
    id: "vcard",
    indexLabel: "03",
    tagline: "Executive Networking",
    title: "Digital vCards",
    subtitle: "Contacts saved in a single scan",
    href: "#studio",
    gradient: "linear-gradient(155deg, #4a2614 0%, #9b5228 52%, #f4b84d 100%)",
    blobMid: "rgba(251, 233, 168, 0.62)",
    blobDeep: "rgba(74, 38, 20, 0.68)",
    icon: "vcard",
  },
  {
    id: "comms",
    indexLabel: "04",
    tagline: "Instant Direct Triggers",
    title: "Email, SMS & Phone",
    subtitle: "Pre-filled messages & one-tap dial",
    href: "#studio",
    gradient: "linear-gradient(155deg, #2d1847 0%, #634099 52%, #c9a9f6 100%)",
    blobMid: "rgba(217, 212, 245, 0.58)",
    blobDeep: "rgba(50, 22, 74, 0.7)",
    icon: "comms",
  },
  {
    id: "drive",
    indexLabel: "05",
    tagline: "Cloud Media & Folders",
    title: "Google Drive Vault",
    subtitle: "Coming soon in Qevoras Pro",
    href: "#studio",
    gradient: "linear-gradient(155deg, #1d1a1c 0%, #5c2a3a 52%, #f39419 100%)",
    blobMid: "rgba(243, 148, 25, 0.52)",
    blobDeep: "rgba(29, 26, 28, 0.72)",
    isPro: true,
    icon: "drive",
  },
];

export function DataFormatsGrid() {
  const { showPremiumToast } = usePremiumToast();
  const { triggerTransition } = useGlassTransition();
  const [openIndex, setOpenIndex] = useState(0);
  const [isTouch, setIsTouch] = useState(false);

  // Detect touch devices and auto-cycle every 2.2s (respecting prefers-reduced-motion)
  useEffect(() => {
    const coarse =
      window.matchMedia?.("(pointer: coarse)").matches ||
      "ontouchstart" in window ||
      navigator.maxTouchPoints > 0;
    const reduced =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    setIsTouch(Boolean(coarse));

    if (!coarse || reduced) return;

    const timer = window.setInterval(() => {
      setOpenIndex((prev) => (prev + 1) % RAIL_ITEMS.length);
    }, 2200);

    return () => window.clearInterval(timer);
  }, []);

  const handleActivate = (
    e: React.MouseEvent<HTMLElement>,
    item: RailFormatItem,
    idx: number
  ) => {
    // On touch, first tap opens a closed sliver; tapping an open sliver triggers its action
    if (isTouch && openIndex !== idx) {
      setOpenIndex(idx);
      return;
    }

    if (item.isPro) {
      showPremiumToast("Google Drive Videos, Photos & Folders QR");
      return;
    }

    const { origin, isKeyboard } = getEventImpactOrigin(e);
    triggerTransition({
      href: item.href,
      label: item.title,
      origin,
      isKeyboard,
    });
  };

  const renderIcon = (kind: RailFormatItem["icon"]) => {
    switch (kind) {
      case "url":
        return <Globe className="w-5 h-5 text-white" aria-hidden="true" />;
      case "wifi":
        return <Wifi className="w-5 h-5 text-white" aria-hidden="true" />;
      case "vcard":
        return <Contact className="w-5 h-5 text-white" aria-hidden="true" />;
      case "comms":
        return <Mail className="w-5 h-5 text-white" aria-hidden="true" />;
      case "drive":
        return <GoogleDriveIcon className="w-5 h-5" />;
    }
  };

  return (
    <section
      id="features"
      className="py-16 md:py-24 relative scroll-mt-24"
      style={{
        paddingLeft: "clamp(20px, 9.5vw, 170px)",
        paddingRight: "clamp(20px, 9.5vw, 170px)",
      }}
    >
      <div className="w-full mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#8a7f83] uppercase">
              Every Payload You Need
            </p>
            <h2
              className="font-serif font-normal text-[#1d1a1c] leading-tight"
              style={{ fontSize: "clamp(26px, 2.6vw, 40px)" }}
            >
              Craft codes for every scenario.
            </h2>
          </div>
          <p className="text-sm text-[#5c5156] max-w-sm leading-relaxed">
            Hover or focus any sliver to explore supported QR formats—all
            generated 100% offline with zero tracking.
          </p>
        </div>

        {/* 5-Sliver Expanding Rail (container-type: inline-size) */}
        <div className="format-rail-stage" role="list" aria-label="Supported QR Formats">
          {RAIL_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.id}
                role="listitem"
                tabIndex={0}
                data-open={isOpen}
                aria-label={`${item.title} — ${item.subtitle}`}
                onMouseEnter={() => setOpenIndex(idx)}
                onFocus={() => setOpenIndex(idx)}
                onClick={(e) => handleActivate(e, item, idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (item.isPro) {
                      showPremiumToast("Google Drive Videos, Photos & Folders QR");
                    } else {
                      const rect = e.currentTarget.getBoundingClientRect();
                      triggerTransition({
                        href: item.href,
                        label: item.title,
                        origin: {
                          x: rect.left + rect.width / 2,
                          y: rect.top + rect.height / 2,
                        },
                        isKeyboard: true,
                      });
                    }
                  }
                }}
                style={
                  {
                    background: item.gradient,
                    "--blob-mid": item.blobMid,
                    "--blob-deep": item.blobDeep,
                  } as React.CSSProperties
                }
                className="format-rail-item cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1a1c]"
              >
                {/* Top Minimal Index + Icon Badge */}
                <div className="relative z-10 p-3.5 sm:p-5 flex items-center justify-between">
                  <span className="w-9 h-9 rounded-full bg-white/18 backdrop-blur-md border border-white/28 flex items-center justify-center shrink-0">
                    {renderIcon(item.icon)}
                  </span>

                  {item.isPro ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#f39419] text-white text-[10px] font-bold uppercase tracking-wider shadow-xs">
                      <Crown className="w-2.5 h-2.5" aria-hidden="true" />
                      <span className="hidden sm:inline">PRO</span>
                    </span>
                  ) : (
                    <span className="text-[11px] font-mono font-semibold text-white/75 tracking-wider">
                      {item.indexLabel}
                    </span>
                  )}
                </div>

                {/* Fixed 44cqw Zero-Rewrap Caption */}
                <div className="format-rail-caption text-white">
                  <div className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-white/75 mb-1">
                    {item.tagline}
                  </div>
                  <div className="flex items-end justify-between gap-3">
                    <div className="min-w-0">
                      <h3
                        className="font-serif text-white leading-none"
                        style={{ fontSize: "clamp(20px, 3cqw, 34px)" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs sm:text-sm text-white/85">
                        {item.subtitle}
                      </p>
                    </div>

                    <span className="hidden sm:inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#1d1a1c] shrink-0 shadow-md">
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom "Not sure where to start?" Card */}
        <div className="mt-8">
          <GlassTransitionLink
            href="#templates"
            transitionLabel="Templates Gallery"
            className="group block bg-white/86 backdrop-blur-md rounded-[18px] p-5 sm:p-6 border border-[#1d1a1c]/8 shadow-[0_12px_30px_rgba(110,60,50,0.10)] hover:shadow-[0_18px_40px_rgba(110,60,50,0.16)] transition-all duration-300 hover:-translate-y-0.5"
          >
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-[12px] bg-[#f7d9c6] flex items-center justify-center shrink-0 text-[#4a0f3a] shadow-2xs group-hover:scale-105 transition-transform">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="font-serif text-lg sm:text-xl text-[#1d1a1c]">
                    Not sure where to start?
                  </h4>
                  <p className="text-xs sm:text-sm text-[#5c5156]">
                    Explore curated designer blueprints and get instant
                    scannable presets.
                  </p>
                </div>
              </div>

              <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#fdf4ee] flex items-center justify-center shrink-0 text-[#1d1a1c] group-hover:bg-[#f39419] group-hover:text-white transition-all shadow-2xs">
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 transition-transform group-hover:translate-x-0.5" />
              </div>
            </div>
          </GlassTransitionLink>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import {
  CheckCircle2,
  XCircle,
  ZoomIn,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { GlassTransitionLink } from "./GlassTransitionLink";

const ZOOM_LEVELS = [2, 4, 8, 16] as const;
const DESIGN_TOOLS = ["Figma", "Illustrator", "InDesign", "Canva", "Laser CNC"];

export function VectorExportSection() {
  const [zoomLevel, setZoomLevel] = useState<number>(4);

  return (
    <section
      id="vector-quality"
      className="py-16 md:py-24 relative scroll-mt-24"
      style={{
        paddingLeft: "clamp(20px, 6vw, 120px)",
        paddingRight: "clamp(20px, 6vw, 120px)",
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#8a7f83] uppercase">
              Commercial Print Standards
            </p>
            <h2
              className="font-serif font-normal text-[#1d1a1c] leading-tight"
              style={{ fontSize: "clamp(28px, 2.8vw, 42px)" }}
            >
              From phone screen, to 50-foot billboard.
            </h2>
          </div>
          <p className="text-sm text-[#5c5156] max-w-sm leading-relaxed">
            Never worry about compression blur or jagged edges. Qevoras exports
            mathematically pure SVG paths that scan at any distance.
          </p>
        </div>

        {/* Main Frosted Comparison Showcase Card */}
        <div className="bg-white/94 backdrop-blur-md rounded-[26px] border border-[#1d1a1c]/8 shadow-[0_22px_54px_rgba(110,60,50,0.14)] overflow-hidden">
          {/* Twilight-Mauve Top Optical Toolbar */}
          <div
            className="px-6 sm:px-8 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-white"
            style={{
              background: "linear-gradient(135deg, #4b3944 0%, #4a0f3a 100%)",
            }}
          >
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide">
              <ZoomIn className="w-4 h-4 text-[#f7c325]" aria-hidden="true" />
              <span>
                Microscopic Optical Inspection ·{" "}
                <strong className="font-mono text-[#fbe9a8]">
                  {zoomLevel}×
                </strong>{" "}
                Magnification
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-[11px] text-white/75 font-medium">
                Zoom:
              </span>
              <div className="inline-flex items-center gap-1 bg-white/15 p-1 rounded-full border border-white/20">
                {ZOOM_LEVELS.map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setZoomLevel(lvl)}
                    className={`px-3 py-1 rounded-full text-xs font-mono font-semibold transition-all select-none cursor-pointer ${
                      zoomLevel === lvl
                        ? "bg-[#f39419] text-white shadow-xs"
                        : "text-white/80 hover:text-white"
                    }`}
                  >
                    {lvl}×
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left 7 Cols: Side-by-Side Optical Loupes */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              {/* Generic Low-Res Raster */}
              <div className="p-6 rounded-[20px] bg-[#fdeee9]/80 border border-[#f7b9a5]/70 flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/85 text-[#8b2c15] font-semibold text-[11px] uppercase tracking-wider mb-4 border border-[#f7b9a5]/60">
                  <XCircle className="w-3.5 h-3.5 text-[#c2410c]" />
                  <span>Generic Raster (PNG)</span>
                </div>

                <div className="w-44 h-44 rounded-[16px] overflow-hidden bg-white border border-[#f7b9a5]/60 flex items-center justify-center p-4 relative shadow-inner">
                  {/* Subtle pixel grid overlay as zoom increases */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                    style={{
                      opacity: zoomLevel >= 4 ? 0.25 : 0.1,
                      backgroundImage:
                        "linear-gradient(to right, rgba(139,44,21,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,44,21,0.18) 1px, transparent 1px)",
                      backgroundSize: `${Math.max(6, 20 - zoomLevel)}px ${Math.max(6, 20 - zoomLevel)}px`,
                    }}
                  />
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full transition-all duration-300"
                    style={{
                      filter: `blur(${Math.min(7, zoomLevel * 0.55)}px)`,
                      transform: `scale(${1 + zoomLevel * 0.025})`,
                    }}
                  >
                    <rect
                      x="10"
                      y="10"
                      width="80"
                      height="80"
                      rx="15"
                      fill="#1d1a1c"
                    />
                    <rect
                      x="25"
                      y="25"
                      width="50"
                      height="50"
                      rx="8"
                      fill="#FFFFFF"
                    />
                    <rect
                      x="38"
                      y="38"
                      width="24"
                      height="24"
                      rx="4"
                      fill="#1d1a1c"
                    />
                  </svg>
                </div>

                <div className="mt-4 text-center">
                  <span className="text-xs font-semibold text-[#8b2c15]">
                    Severe pixelation &amp; optical blur
                  </span>
                  <p className="text-[11px] text-[#5c5156] mt-1 leading-relaxed">
                    Causes scanner dropouts, ink bleed, and broken print runs.
                  </p>
                </div>
              </div>

              {/* Qevoras Vector SVG */}
              <div className="p-6 rounded-[20px] bg-[#eef4ea]/90 border border-[#c9d8be] flex flex-col items-center relative">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-[#1b3b2b] font-semibold text-[11px] uppercase tracking-wider mb-4 border border-[#c9d8be]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#4f8a5b]" />
                  <span>Qevoras Vector (SVG)</span>
                </div>

                <div className="w-44 h-44 rounded-[16px] overflow-hidden bg-white border border-[#c9d8be] flex items-center justify-center p-4 relative shadow-[0_10px_28px_rgba(27,59,43,0.08)]">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-full h-full transition-transform duration-300"
                    style={{
                      transform: `scale(${1 + zoomLevel * 0.025})`,
                    }}
                  >
                    <rect
                      x="10"
                      y="10"
                      width="80"
                      height="80"
                      rx="20"
                      fill="#4A0F3A"
                    />
                    <rect
                      x="25"
                      y="25"
                      width="50"
                      height="50"
                      rx="12"
                      fill="#FFFFFF"
                    />
                    <rect
                      x="38"
                      y="38"
                      width="24"
                      height="24"
                      rx="6"
                      fill="#4A0F3A"
                    />
                  </svg>
                </div>

                <div className="mt-4 text-center">
                  <span className="text-xs font-semibold text-[#1b3b2b]">
                    Razor-sharp mathematical paths
                  </span>
                  <p className="text-[11px] text-[#5c5156] mt-1 leading-relaxed">
                    Infinite clarity for offset print, packaging &amp; signage.
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Editorial Copy + Tool Chips + Studio CTA */}
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#f7ebf3] text-[#4a0f3a] text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#f39419]" />
                <span>Infinite Scalability Guarantee</span>
              </div>

              <h3 className="font-serif text-2xl sm:text-3xl text-[#1d1a1c] leading-snug">
                Export once, print anywhere without compromise.
              </h3>

              <p className="text-sm sm:text-base text-[#5c5156] leading-relaxed">
                When you scale a low-res PNG onto a storefront banner or product
                box, edges fuzz and cameras fail to lock on. Qevoras outputs
                clean, standards-compliant SVG paths ready for any professional
                workflow.
              </p>

              {/* Compatible Design Tool Pills */}
              <div className="flex flex-wrap gap-2 pt-1">
                {DESIGN_TOOLS.map((tool) => (
                  <span
                    key={tool}
                    className="px-3 py-1 rounded-full bg-[#fdf4ee] border border-[#1d1a1c]/8 text-xs font-medium text-[#1d1a1c]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                <GlassTransitionLink
                  href="#studio"
                  transitionLabel="Interactive Studio"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#f39419] hover:bg-[#df8410] text-white text-sm font-semibold shadow-[0_10px_24px_rgba(243,148,25,0.28)] transition-all active:scale-[0.98]"
                >
                  <span>Export Vector SVG Free</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </GlassTransitionLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

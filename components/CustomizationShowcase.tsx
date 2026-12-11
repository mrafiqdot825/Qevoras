"use client";

import { useMemo, useState } from "react";
import {
  Eye,
  Palette,
  Award,
  Layers,
  ArrowRight,
  Sparkles,
  Smartphone,
  CheckCircle2,
} from "lucide-react";
import { THEME_PRESETS } from "../data/theme-presets";
import {
  generateQRSVGString,
  type EyeStyle,
  type LogoPreset,
  type ModuleShape,
} from "../utils/qr-generator";
import { GlassTransitionLink } from "./GlassTransitionLink";

type FeatureKey = "modules" | "eyes" | "badges" | "palettes";

export function CustomizationShowcase() {
  const [activeFeature, setActiveFeature] = useState<FeatureKey>("modules");
  const [viewMode, setViewMode] = useState<"live" | "app">("live");

  const [moduleShape, setModuleShape] = useState<ModuleShape>("rounded");
  const [eyeStyle, setEyeStyle] = useState<EyeStyle>("rounded");
  const [logo, setLogo] = useState<LogoPreset>("qevoras");
  const [themeIdx, setThemeIdx] = useState(0);

  const currentTheme = THEME_PRESETS[themeIdx];

  const liveSvg = useMemo(() => {
    return generateQRSVGString({
      text: "https://www.qevoras.com/",
      fgColor: currentTheme.qrColor,
      bgColor: "#FFFFFF",
      moduleShape,
      eyeStyle,
      logo,
    });
  }, [currentTheme.qrColor, moduleShape, eyeStyle, logo]);

  const customizationFeatures: {
    key: FeatureKey;
    title: string;
    badge: string;
    desc: string;
    icon: typeof Layers;
    accentBg: string;
  }[] = [
    {
      key: "modules",
      title: "Module Shapes",
      badge: "Tile Geometry",
      desc: "Transform traditional blocky grids into sleek rounded pebbles, organic circular dots, or crisp architectural squares.",
      icon: Layers,
      accentBg: "bg-[#f3f1fc]",
    },
    {
      key: "eyes",
      title: "Eye Styling",
      badge: "Locator Framing",
      desc: "Redesign all 3 corner finder patterns with concentric circular rings, softened curves, or sharp rectilinear bevels.",
      icon: Eye,
      accentBg: "bg-[#eef4ea]",
    },
    {
      key: "badges",
      title: "Brand Center Badges",
      badge: "Level-H Protected",
      desc: "Embed your mark, star, heart, or security shield in the center—protected by 30% Reed-Solomon error correction.",
      icon: Award,
      accentBg: "bg-[#fef9e7]",
    },
    {
      key: "palettes",
      title: "Curated Luxury Palettes",
      badge: "Contrast Tested",
      desc: "Eliminate low-contrast scan failures with pre-tested editorial colorways engineered for instant camera lock-on.",
      icon: Palette,
      accentBg: "bg-[#fdeee9]",
    },
  ];

  return (
    <section
      id="customization"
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
              Unlimited Visual Expression
            </p>
            <h2
              className="font-serif font-normal text-[#1d1a1c] leading-tight"
              style={{ fontSize: "clamp(28px, 2.8vw, 42px)" }}
            >
              Craft your brand, in every millimeter.
            </h2>
          </div>
          <p className="text-sm text-[#5c5156] max-w-sm leading-relaxed">
            Click any control below to test module curves, corner eyes, center
            badges, and luxury palettes live.
          </p>
        </div>

        {/* 2-Column Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-stretch">
          {/* Left Column: Interactive Feature Accordion Cards */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-3.5">
            {customizationFeatures.map((feat) => {
              const Icon = feat.icon;
              const isActive = activeFeature === feat.key;

              return (
                <div
                  key={feat.key}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    setActiveFeature(feat.key);
                    setViewMode("live");
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveFeature(feat.key);
                      setViewMode("live");
                    }
                  }}
                  className={`relative rounded-[20px] p-5 sm:p-6 border transition-all duration-300 cursor-pointer overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1a1c] ${
                    isActive
                      ? "bg-white/96 border-[#1d1a1c]/12 shadow-[0_18px_44px_rgba(110,60,50,0.14)] -translate-y-0.5"
                      : "bg-white/65 hover:bg-white/88 border-[#1d1a1c]/7 shadow-[0_6px_20px_rgba(110,60,50,0.06)]"
                  }`}
                >
                  {/* Active Left Sunset Orange Bar */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 bottom-0 left-0 w-1 bg-[#f39419] transition-opacity duration-300 ${
                      isActive ? "opacity-100" : "opacity-0"
                    }`}
                  />

                  <div className="flex items-start gap-4">
                    <div
                      className={`w-11 h-11 rounded-[13px] flex items-center justify-center shrink-0 transition-colors duration-300 ${
                        isActive
                          ? "bg-[#1d1a1c] text-white shadow-sm"
                          : `${feat.accentBg} text-[#4a0f3a]`
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center flex-wrap gap-2">
                        <h3 className="font-serif text-xl sm:text-2xl text-[#1d1a1c] leading-snug">
                          {feat.title}
                        </h3>
                        <span
                          className={`text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            isActive
                              ? "bg-[#f7d9c6] text-[#4a0f3a]"
                              : "bg-[#fdf4ee] text-[#8a7f83]"
                          }`}
                        >
                          {feat.badge}
                        </span>
                      </div>

                      <p className="mt-1.5 text-xs sm:text-sm text-[#5c5156] leading-relaxed">
                        {feat.desc}
                      </p>

                      {/* Inline Live Controls for the Active Feature */}
                      {isActive && (
                        <div
                          className="mt-4 pt-3.5 border-t border-[#1d1a1c]/8 flex items-center flex-wrap gap-2"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {feat.key === "modules" &&
                            (["rounded", "dots", "square"] as ModuleShape[]).map(
                              (shape) => (
                                <button
                                  key={shape}
                                  type="button"
                                  onClick={() => setModuleShape(shape)}
                                  className={`px-3.5 py-1.5 rounded-full text-xs capitalize font-semibold transition-colors cursor-pointer ${
                                    moduleShape === shape
                                      ? "bg-[#f39419] text-white shadow-xs"
                                      : "bg-[#fdf4ee] text-[#5c5156] hover:bg-[#f7d9c6]/70 hover:text-[#1d1a1c]"
                                  }`}
                                >
                                  {shape}
                                </button>
                              )
                            )}

                          {feat.key === "eyes" &&
                            (["rounded", "circle", "square"] as EyeStyle[]).map(
                              (eye) => (
                                <button
                                  key={eye}
                                  type="button"
                                  onClick={() => setEyeStyle(eye)}
                                  className={`px-3.5 py-1.5 rounded-full text-xs capitalize font-semibold transition-colors cursor-pointer ${
                                    eyeStyle === eye
                                      ? "bg-[#f39419] text-white shadow-xs"
                                      : "bg-[#fdf4ee] text-[#5c5156] hover:bg-[#f7d9c6]/70 hover:text-[#1d1a1c]"
                                  }`}
                                >
                                  {eye} eyes
                                </button>
                              )
                            )}

                          {feat.key === "badges" &&
                            (
                              ["qevoras", "star", "heart", "shield", "none"] as LogoPreset[]
                            ).map((b) => (
                              <button
                                key={b}
                                type="button"
                                onClick={() => setLogo(b)}
                                className={`px-3.5 py-1.5 rounded-full text-xs capitalize font-semibold transition-colors cursor-pointer ${
                                  logo === b
                                    ? "bg-[#f39419] text-white shadow-xs"
                                    : "bg-[#fdf4ee] text-[#5c5156] hover:bg-[#f7d9c6]/70 hover:text-[#1d1a1c]"
                                }`}
                              >
                                {b}
                              </button>
                            ))}

                          {feat.key === "palettes" &&
                            THEME_PRESETS.slice(0, 6).map((preset, idx) => (
                              <button
                                key={preset.id}
                                type="button"
                                onClick={() => setThemeIdx(idx)}
                                title={preset.name}
                                aria-label={`Select ${preset.name} palette`}
                                className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-transform cursor-pointer ${
                                  themeIdx === idx
                                    ? "scale-110 border-[#1d1a1c] shadow-sm"
                                    : "border-white shadow-xs hover:scale-105"
                                }`}
                                style={{
                                  background: `linear-gradient(135deg, ${preset.gradient[0]}, ${preset.gradient[2]})`,
                                }}
                              >
                                <span
                                  className="w-3.5 h-3.5 rounded-full"
                                  style={{ backgroundColor: preset.qrColor }}
                                />
                              </button>
                            ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Sunset Mauve Live QR Stage / Android App Preview */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="flex-1 rounded-[24px] overflow-hidden bg-white/94 backdrop-blur-md border border-[#1d1a1c]/8 shadow-[0_22px_54px_rgba(110,60,50,0.16)] flex flex-col">
              {/* Top Twilight-Mauve Mode Switcher Bar */}
              <div
                className="px-5 py-4 flex items-center justify-between gap-3 text-white"
                style={{
                  background:
                    "linear-gradient(135deg, #4b3944 0%, #4a0f3a 100%)",
                }}
              >
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-[#f7c325]" />
                  <span>
                    {viewMode === "live" ? "Live Optical Preview" : "Android UI"}
                  </span>
                </div>

                <div className="inline-flex bg-white/15 p-1 rounded-full border border-white/20 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setViewMode("live")}
                    className={`px-3 py-1 rounded-full transition-colors cursor-pointer ${
                      viewMode === "live"
                        ? "bg-white text-[#1d1a1c]"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    Live QR
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("app")}
                    className={`inline-flex items-center gap-1 px-3 py-1 rounded-full transition-colors cursor-pointer ${
                      viewMode === "app"
                        ? "bg-white text-[#1d1a1c]"
                        : "text-white/85 hover:text-white"
                    }`}
                  >
                    <Smartphone className="w-3 h-3" />
                    <span>App</span>
                  </button>
                </div>
              </div>

              {/* Stage Canvas */}
              <div
                className="flex-1 p-7 sm:p-8 flex flex-col items-center justify-center relative overflow-hidden transition-all duration-500"
                style={{
                  background: `linear-gradient(145deg, ${currentTheme.gradient[0]}, ${currentTheme.gradient[1]}, ${currentTheme.gradient[2]})`,
                }}
              >
                {/* Concentric Decorative Rings */}
                <div
                  aria-hidden="true"
                  className="absolute w-72 h-72 rounded-full border border-white/50 pointer-events-none"
                />
                <div
                  aria-hidden="true"
                  className="absolute w-96 h-96 rounded-full border border-white/30 pointer-events-none"
                />

                {viewMode === "live" ? (
                  <>
                    <div className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 p-4 bg-white rounded-[18px] shadow-[0_20px_48px_rgba(29,26,28,0.18)] border border-white transition-transform duration-300 hover:scale-[1.03]">
                      <div
                        className="w-full h-full"
                        dangerouslySetInnerHTML={{ __html: liveSvg }}
                      />
                    </div>

                    <div className="relative z-10 mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] font-semibold text-[#1d1a1c]">
                      <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-white/92 border border-[#1d1a1c]/8 shadow-2xs capitalize">
                        <CheckCircle2 className="w-3 h-3 text-[#4f8a5b]" />
                        {moduleShape} · {eyeStyle}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-white/92 border border-[#1d1a1c]/8 shadow-2xs">
                        {currentTheme.name}
                      </span>
                    </div>
                  </>
                ) : (
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="relative w-full max-w-[235px] rounded-[34px] overflow-hidden border-[6px] border-[#1d1a1c] shadow-[0_24px_54px_rgba(29,26,28,0.3)] bg-[#1d1a1c]">
                      <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3 bg-[#1d1a1c] rounded-full z-10" />
                      <img
                        src="/screenshots/03-customize.png"
                        alt="Qevoras Customization Tab — Custom Module Shapes and Corner Eye Geometries"
                        className="w-full h-auto object-cover"
                        loading="lazy"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Action Bar */}
              <div className="px-6 py-4 bg-white border-t border-[#1d1a1c]/8 flex items-center justify-between gap-3">
                <span className="text-xs text-[#5c5156]">
                  Ready to export as infinite SVG?
                </span>
                <GlassTransitionLink
                  href="#studio"
                  transitionLabel="Interactive Studio"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#f39419] hover:bg-[#df8410] text-white text-xs font-semibold shadow-xs transition-colors shrink-0"
                >
                  <span>Open Studio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </GlassTransitionLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

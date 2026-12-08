"use client";

import { useState, useMemo, useEffect } from "react";
import {
  ArrowRight,
  Heart,
  Star,
  Download,
  X,
  Check,
  Sparkles,
} from "lucide-react";
import {
  TEMPLATES_DATA,
  TEMPLATE_CATEGORIES,
  type TemplateItem,
} from "../data/templates";
import {
  downloadPNG,
  downloadSVG,
  generateQRSVGString,
} from "../utils/qr-generator";
import { Button } from "./ui/Button";
import { GlassTransitionLink } from "./GlassTransitionLink";
import { usePremiumToast } from "./PremiumToastProvider";

export function TemplatesGallery() {
  const { showPremiumToast } = usePremiumToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [poppedId, setPoppedId] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<TemplateItem | null>(
    null
  );
  const [exportedKind, setExportedKind] = useState<string | null>(null);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === "All") return TEMPLATES_DATA.slice(0, 8);
    return TEMPLATES_DATA.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
    setPoppedId(id);
    window.setTimeout(() => setPoppedId(null), 380);
  };

  useEffect(() => {
    if (!activeTemplate) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTemplate(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [activeTemplate]);

  const activeSvg = useMemo(() => {
    if (!activeTemplate) return "";
    return generateQRSVGString({
      text: activeTemplate.sampleValue,
      fgColor: activeTemplate.color,
      bgColor: "#FFFFFF",
      moduleShape: activeTemplate.moduleShape,
      eyeStyle: activeTemplate.eyeStyle,
      logo: activeTemplate.logo,
    });
  }, [activeTemplate]);

  const handleExport = (kind: "svg" | "png") => {
    if (!activeTemplate || !activeSvg) return;
    const slug = activeTemplate.title.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    if (kind === "svg") {
      downloadSVG(activeSvg, `qevoras-${slug}.svg`);
      setExportedKind("SVG Downloaded ✓");
    } else {
      downloadPNG(activeSvg, `qevoras-${slug}.png`, 2048);
      setExportedKind("2048px PNG Downloaded ✓");
    }
    window.setTimeout(() => setExportedKind(null), 2200);
  };

  return (
    <section
      id="templates"
      className="py-16 md:py-24 relative scroll-mt-24"
      style={{
        paddingLeft: "clamp(20px, 9.5vw, 170px)",
        paddingRight: "clamp(20px, 9.5vw, 170px)",
      }}
    >
      <div className="w-full mx-auto">
        {/* Krung-Style Section Header: Gilda Display Left + See All Pill Right */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-widest text-[#8a7f83] uppercase">
              Curated Designer Blueprints
            </p>
            <h2
              className="font-serif font-normal text-[#1d1a1c] leading-tight"
              style={{ fontSize: "clamp(26px, 2.45vw, 38px)" }}
            >
              Recommended QR Templates
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className="self-start sm:self-auto px-5 py-2 rounded-[20px] border-[1.4px] border-[#1d1a1c] text-xs sm:text-sm font-medium text-[#1d1a1c] hover:bg-[#1d1a1c] hover:text-white transition-colors duration-200 cursor-pointer"
          >
            See All
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center overflow-x-auto pb-3 gap-2 mb-8 no-scrollbar">
          {TEMPLATE_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap transition-all duration-200 select-none cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#1d1a1c] text-white shadow-xs"
                  : "bg-white/75 text-[#5c5156] hover:text-[#1d1a1c] hover:bg-white border border-[#1d1a1c]/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 4-Column Tactile Editorial Cards Grid (2 cols <= 1000px) */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 min-[1001px]:grid-cols-4"
          style={{ gap: "clamp(14px, 2.2vw, 30px)" }}
        >
          {filteredTemplates.map((template) => {
            const svgString = generateQRSVGString({
              text: template.sampleValue,
              fgColor: template.color,
              bgColor: "#FFFFFF",
              moduleShape: template.moduleShape,
              eyeStyle: template.eyeStyle,
              logo: template.logo,
            });
            const isFav = Boolean(favorites[template.id]);
            const isDrivePro = template.logo === "drive";

            return (
              <div
                key={template.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (isDrivePro) {
                    showPremiumToast("Google Drive Media Vault Template");
                    return;
                  }
                  setActiveTemplate(template);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    if (isDrivePro) {
                      showPremiumToast("Google Drive Media Vault Template");
                      return;
                    }
                    setActiveTemplate(template);
                  }
                }}
                className="group relative aspect-[203/268] rounded-[12px] overflow-hidden shadow-[0_12px_30px_rgba(110,60,50,0.16)] hover:shadow-[0_20px_42px_rgba(110,60,50,0.24)] hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between p-4 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1d1a1c]"
                style={{
                  background: `linear-gradient(155deg, ${template.gradient[0]} 0%, ${template.gradient[1]} 100%)`,
                }}
              >
                {/* Bottom Darkening Gradient for Crisp White Overlay Copy */}
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-[55%] pointer-events-none"
                  style={{
                    background:
                      "linear-gradient(180deg, rgba(29,26,28,0) 0%, rgba(29,26,28,0.68) 65%, rgba(29,26,28,0.88) 100%)",
                  }}
                />

                {/* Top Row: Frosted Format/Free Pill + 30px White Heart Button */}
                <div className="relative z-10 flex items-center justify-between">
                  {isDrivePro ? (
                    <span className="px-2.5 py-1 rounded-[6px] bg-[#f39419] text-[11px] font-bold uppercase tracking-wider text-white shadow-2xs">
                      PRO
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 rounded-[6px] bg-white/82 backdrop-blur-[6px] text-[11.5px] font-semibold text-[#1d1a1c] shadow-2xs">
                      Free
                      <span className="opacity-60 font-normal">/{template.type}</span>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={(e) => toggleFavorite(e, template.id)}
                    aria-label={
                      isFav
                        ? `Remove ${template.title} from favorites`
                        : `Save ${template.title} to favorites`
                    }
                    className={`w-[30px] h-[30px] rounded-full bg-white/92 backdrop-blur-xs flex items-center justify-center shadow-xs transition-transform cursor-pointer ${
                      poppedId === template.id ? "animate-heart-pop" : ""
                    }`}
                  >
                    <Heart
                      className={`w-3.5 h-3.5 transition-colors ${
                        isFav
                          ? "fill-[#ff4d5e] text-[#ff4d5e]"
                          : "text-[#1d1a1c]"
                      }`}
                    />
                  </button>
                </div>

                {/* Center Floating Crisp Scannable QR Preview */}
                <div className="relative z-10 my-auto flex items-center justify-center">
                  <div className="w-[62%] aspect-square bg-white rounded-[12px] p-2.5 shadow-[0_12px_28px_rgba(29,26,28,0.18)] transition-transform duration-700 ease-out group-hover:scale-[1.07]">
                    <div
                      className="w-full h-full"
                      dangerouslySetInnerHTML={{ __html: svgString }}
                    />
                  </div>
                </div>

                {/* Bottom-Left Overlay Copy: Name, Category, 5 Yellow Stars */}
                <div className="relative z-10 text-white space-y-1">
                  <h3 className="font-sans font-semibold text-[15.5px] leading-snug">
                    {template.title}
                  </h3>
                  <div className="text-[12px] text-white/80">
                    {template.category} · {template.moduleShape}
                  </div>
                  <div className="flex items-center gap-1 pt-0.5">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-3 h-3 fill-[#f7c325] text-[#f7c325]"
                        aria-hidden="true"
                      />
                    ))}
                    <span className="text-[11.5px] font-medium text-white/90 ml-1">
                      4,9
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Explore More Editorial Banner */}
        <div className="mt-14 bg-white/88 backdrop-blur-md rounded-[22px] p-8 sm:p-10 border border-[#1d1a1c]/8 shadow-[0_16px_42px_rgba(110,60,50,0.12)] flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="text-xs font-semibold text-[#f39419] uppercase tracking-wider">
              Explore 50+ Specialized Presets
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1d1a1c]">
              Every template is 100% editable &amp; print-ready
            </h3>
            <p className="text-sm text-[#5c5156] leading-relaxed">
              Customize contact cards, Wi-Fi guest keys, restaurant menus, and
              Google Drive vaults with infinite vector SVG export.
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Button variant="primary" size="lg" href="#studio">
              Open Live Studio
            </Button>
          </div>
        </div>
      </div>

      {/* Template Detail & Instant Export Modal */}
      {activeTemplate && (
        <div
          className="fixed inset-0 z-[95] bg-[#1d1a1c]/50 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveTemplate(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-detail-title"
            className="relative w-full max-w-2xl bg-white rounded-[22px] overflow-hidden shadow-[0_28px_72px_rgba(29,26,28,0.3)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Peach Band (Krung Detail Aesthetic) */}
            <div className="bg-[#f7d9c6] px-6 sm:px-8 pt-6 pb-5 flex items-center justify-between">
              <div className="text-xs text-[#5c5156]">
                Home › Templates › {activeTemplate.category} ›{" "}
                <span className="text-[#8a7f83]">{activeTemplate.title}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveTemplate(null)}
                aria-label="Close template detail"
                className="w-8 h-8 rounded-full bg-white/85 hover:bg-white text-[#1d1a1c] flex items-center justify-center shadow-xs cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-7 items-center">
              {/* Left QR Preview */}
              <div
                className="md:col-span-5 rounded-[14px] p-5 flex items-center justify-center"
                style={{
                  background: `linear-gradient(145deg, ${activeTemplate.gradient[0]}, ${activeTemplate.gradient[1]})`,
                }}
              >
                <div
                  className="w-full aspect-square bg-white rounded-[12px] p-3 shadow-md"
                  dangerouslySetInnerHTML={{ __html: activeSvg }}
                />
              </div>

              {/* Right Details & Instant Export Card */}
              <div className="md:col-span-7 space-y-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a0f3a] mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-[#f39419]" />
                    <span>{activeTemplate.category} Preset</span>
                  </div>
                  <h3
                    id="template-detail-title"
                    className="font-serif text-3xl text-[#1d1a1c] leading-tight"
                  >
                    {activeTemplate.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#5c5156] leading-relaxed">
                    {activeTemplate.desc}
                  </p>
                </div>

                <div className="bg-[#fdf4ee] rounded-[14px] p-4 border border-[#1d1a1c]/8 space-y-3">
                  <div className="flex items-center justify-between text-xs text-[#5c5156]">
                    <span>
                      Shape:{" "}
                      <strong className="capitalize text-[#1d1a1c]">
                        {activeTemplate.moduleShape}
                      </strong>
                    </span>
                    <span>
                      Eyes:{" "}
                      <strong className="capitalize text-[#1d1a1c]">
                        {activeTemplate.eyeStyle}
                      </strong>
                    </span>
                    <span>
                      Error Correction:{" "}
                      <strong className="text-[#1d1a1c]">Level-H</strong>
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleExport("svg")}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#f39419] hover:bg-[#df8410] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>Export SVG</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleExport("png")}
                      className="flex-1 py-2.5 px-4 rounded-full bg-[#1d1a1c] hover:bg-[#332c30] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                    >
                      <Download className="w-4 h-4" />
                      <span>2048px PNG</span>
                    </button>
                  </div>

                  {exportedKind && (
                    <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1b5e36]">
                      <Check className="w-3.5 h-3.5" />
                      <span>{exportedKind}</span>
                    </div>
                  )}
                </div>

                <div className="pt-1 flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-[#ff4d5e] text-[#ff4d5e]"
                      />
                    ))}
                    <span className="text-xs text-[#5c5156] ml-1">
                      4.9 (1,280 scans)
                    </span>
                  </div>

                  <GlassTransitionLink
                    href="#studio"
                    transitionLabel="Interactive Studio"
                    onBeforeNavigate={() => setActiveTemplate(null)}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1d1a1c] hover:text-[#f39419] transition-colors"
                  >
                    <span>Customize in Studio</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </GlassTransitionLink>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

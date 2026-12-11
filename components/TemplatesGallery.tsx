"use client";

import { useState, useMemo, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
  Download,
  X,
  Check,
  Sparkles,
  Crown,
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

// Width share by distance from active panel: 0 -> hero, 1 -> side, 2 -> slim, 3 -> sliver
const SHARE = [0.52, 0.15, 0.055, 0.028, 0];

function getShare(distanceAbs: number): number {
  if (distanceAbs >= 4) return 0;
  const i = Math.floor(distanceAbs);
  const t = distanceAbs - i;
  return SHARE[i] + (SHARE[i + 1] - SHARE[i]) * t;
}

const PANEL_BACKGROUNDS: string[] = [
  "linear-gradient(145deg, #4b3944 0%, #7d5865 48%, #d69386 100%)",
  "linear-gradient(145deg, #2d3b2c 0%, #5c7356 52%, #c9d8be 100%)",
  "linear-gradient(145deg, #4a2614 0%, #9b5228 52%, #f4b84d 100%)",
  "linear-gradient(145deg, #2d1847 0%, #634099 52%, #c9a9f6 100%)",
  "linear-gradient(145deg, #450c2c 0%, #8b2859 52%, #f7b9a5 100%)",
  "linear-gradient(145deg, #1b2838 0%, #3a5678 52%, #afc0f5 100%)",
  "linear-gradient(145deg, #252023 0%, #4e4248 52%, #d8c3b8 100%)",
  "linear-gradient(145deg, #3c1e34 0%, #7a3e63 52%, #f0bfa8 100%)",
  "linear-gradient(145deg, #3d2c0b 0%, #8c6519 52%, #fbe9a8 100%)",
];

export function TemplatesGallery() {
  const { showPremiumToast } = usePremiumToast();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const [poppedId, setPoppedId] = useState<string | null>(null);
  const [activeTemplate, setActiveTemplate] = useState<TemplateItem | null>(
    null
  );
  const [exportedKind, setExportedKind] = useState<string | null>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const panelRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const capWrapRefs = useRef<(HTMLDivElement | null)[]>([]);
  const capSpanRefs = useRef<(HTMLSpanElement | null)[]>([]);

  const stateRef = useRef({ pos: 0, open: 1 });
  const curRef = useRef(0);
  const tweenRef = useRef<gsap.core.Tween | null>(null);
  const autoRef = useRef<gsap.core.Tween | null>(null);
  const hoverPausedRef = useRef(false);
  const modalOpenRef = useRef(false);

  const filteredTemplates = useMemo(() => {
    if (selectedCategory === "All") return TEMPLATES_DATA;
    return TEMPLATES_DATA.filter((t) => t.category === selectedCategory);
  }, [selectedCategory]);

  const templateSvgs = useMemo(() => {
    const map: Record<string, string> = {};
    for (const t of filteredTemplates) {
      map[t.id] = generateQRSVGString({
        text: t.sampleValue,
        fgColor: t.color,
        bgColor: "#FFFFFF",
        moduleShape: t.moduleShape,
        eyeStyle: t.eyeStyle,
        logo: t.logo,
      });
    }
    return map;
  }, [filteredTemplates]);

  useEffect(() => {
    modalOpenRef.current = Boolean(activeTemplate);
    if (activeTemplate) {
      autoRef.current?.kill();
    }
  }, [activeTemplate]);

  const renderCascade = useCallback(() => {
    const track = trackRef.current;
    const n = filteredTemplates.length;
    if (!track || n === 0) return;

    const TW = track.clientWidth;
    if (TW <= 0) return;

    const GAP = 8;
    const { pos, open } = stateRef.current;

    const wrap = (d: number) => {
      let r = ((d % n) + n) % n;
      if (r > n / 2) r -= n;
      return r;
    };

    const items = filteredTemplates
      .map((_, i) => {
        const d = n === 1 ? 0 : wrap(i - pos);
        let raw = n === 1 ? 1 : getShare(Math.abs(d));
        raw =
          raw * open +
          (Math.abs(d) < 0.5 ? 1 - open : 0) * (1 - Math.abs(d) * 2);
        return {
          i,
          d,
          raw,
          g: GAP * Math.min(1, raw / 0.02),
        };
      })
      .sort((a, b) => a.d - b.d);

    const sumRaw = items.reduce((s, it) => s + it.raw, 0) || 1;
    const sumGap =
      items.reduce((s, it) => s + it.g, 0) - (items[items.length - 1]?.g || 0);
    const S = (TW - sumGap) / sumRaw;
    const heroW = Math.max(
      SHARE[0] * S * open,
      ...items.map((it) => it.raw * S)
    );

    let x = 0;
    for (const it of items) {
      const panel = panelRefs.current[it.i];
      const inner = innerRefs.current[it.i];
      const capWrap = capWrapRefs.current[it.i];
      const w = Math.max(0, it.raw * S);

      if (panel) {
        gsap.set(panel, {
          x,
          width: w,
          autoAlpha: w < 0.5 ? 0 : 1,
          zIndex: 10 - Math.round(Math.abs(it.d)),
        });
      }
      if (inner) {
        // Keep inner stage hero-sized and centered so panels act as moving windows
        gsap.set(inner, {
          width: heroW,
          x: -heroW / 2 + it.d * heroW * 0.08,
        });
      }
      if (capWrap) {
        gsap.set(capWrap, {
          opacity: Math.max(0, 1 - Math.abs(it.d) * 2.2),
        });
      }
      x += w + it.g;
    }
  }, [filteredTemplates]);

  const stopAuto = useCallback(() => {
    autoRef.current?.kill();
    autoRef.current = null;
  }, []);

  const goToRef = useRef<(target: number, dur?: number) => void>(() => {});

  const restartAuto = useCallback(() => {
    stopAuto();
    if (
      filteredTemplates.length <= 1 ||
      hoverPausedRef.current ||
      modalOpenRef.current
    ) {
      return;
    }
    if (
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    autoRef.current = gsap.delayedCall(2.8, () =>
      goToRef.current(curRef.current + 1)
    );
  }, [filteredTemplates.length, stopAuto]);

  const goTo = useCallback(
    (target: number, dur = 1.05) => {
      const n = filteredTemplates.length;
      if (n <= 1) return;

      const dir = Math.sign(target - curRef.current) || 1;
      curRef.current = Math.round(target);
      const normalizedIdx = ((curRef.current % n) + n) % n;
      setActiveIdx(normalizedIdx);

      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

      tweenRef.current?.kill();
      tweenRef.current = gsap.to(stateRef.current, {
        pos: curRef.current,
        duration: reduce ? 0.01 : dur,
        ease: "power3.inOut",
        onUpdate: renderCascade,
      });

      const capSpan = capSpanRefs.current[normalizedIdx];
      if (capSpan && !reduce) {
        gsap.fromTo(
          capSpan,
          { yPercent: dir > 0 ? 110 : -110 },
          {
            yPercent: 0,
            duration: 0.75,
            delay: dur * 0.42,
            ease: "expo.out",
            overwrite: true,
          }
        );
      }

      restartAuto();
    },
    [filteredTemplates.length, renderCascade, restartAuto]
  );

  useEffect(() => {
    goToRef.current = goTo;
  }, [goTo]);

  const next = useCallback(() => goTo(curRef.current + 1), [goTo]);
  const prev = useCallback(() => goTo(curRef.current - 1), [goTo]);

  // Initialize / reset on category change or resize
  useEffect(() => {
    stopAuto();
    tweenRef.current?.kill();
    curRef.current = 0;
    stateRef.current = { pos: 0, open: 1 };
    setActiveIdx(0);

    renderCascade();
    restartAuto();

    const onResize = () => renderCascade();
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      window.removeEventListener("resize", onResize);
      stopAuto();
      tweenRef.current?.kill();
    };
  }, [filteredTemplates, renderCascade, restartAuto, stopAuto]);

  // Keyboard ArrowLeft / ArrowRight when section is in view
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (modalOpenRef.current) return;
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      if (!rootRef.current) return;
      const rect = rootRef.current.getBoundingClientRect();
      const inView = rect.top < window.innerHeight * 0.85 && rect.bottom > 120;
      if (!inView) return;

      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [next, prev]);

  // Velocity-aware horizontal drag on the track
  const dragRef = useRef({
    active: false,
    x0: 0,
    p0: 0,
    lx: 0,
    lt: 0,
    v: 0,
    moved: false,
  });

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (filteredTemplates.length <= 1) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, a")) return;

    dragRef.current = {
      active: true,
      x0: e.clientX,
      p0: stateRef.current.pos,
      lx: e.clientX,
      lt: performance.now(),
      v: 0,
      moved: false,
    };
    tweenRef.current?.kill();
    stopAuto();
    trackRef.current?.setPointerCapture(e.pointerId);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const now = performance.now();
    const dxStep = e.clientX - dragRef.current.lx;
    dragRef.current.v = dxStep / Math.max(1, now - dragRef.current.lt);
    dragRef.current.lx = e.clientX;
    dragRef.current.lt = now;

    if (Math.abs(e.clientX - dragRef.current.x0) > 6) {
      dragRef.current.moved = true;
    }

    stateRef.current.pos =
      dragRef.current.p0 -
      (e.clientX - dragRef.current.x0) / (trackRef.current.clientWidth * 0.3);
    renderCascade();
  };

  const handleTrackPointerUp = () => {
    if (!dragRef.current.active) return;
    const v = dragRef.current.v;
    dragRef.current.active = false;
    goTo(Math.round(stateRef.current.pos - v * 0.9), 0.95);
  };

  const toggleFavorite = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    setFavorites((prevFav) => ({ ...prevFav, [id]: !prevFav[id] }));
    setPoppedId(id);
    window.setTimeout(() => setPoppedId(null), 380);
  };

  const handleInspectTemplate = (template: TemplateItem) => {
    if (template.logo === "drive") {
      showPremiumToast("Google Drive Media Vault Template");
      return;
    }
    setActiveTemplate(template);
  };

  const handlePanelClick = (idx: number, template: TemplateItem) => {
    if (dragRef.current.moved) return;
    const n = filteredTemplates.length;
    if (idx === activeIdx) {
      handleInspectTemplate(template);
      return;
    }
    // Glide clicked flanking panel directly into the center hero slot
    let delta = ((idx - activeIdx) % n + n) % n;
    if (delta > n / 2) delta -= n;
    goTo(curRef.current + delta, 0.95);
  };

  useEffect(() => {
    if (!activeTemplate) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveTemplate(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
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

  const currentCounter =
    filteredTemplates.length > 0
      ? String(activeIdx + 1).padStart(2, "0")
      : "00";
  const totalCounter = String(filteredTemplates.length).padStart(2, "0");

  return (
    <section
      id="templates"
      ref={rootRef}
      onPointerEnter={() => {
        hoverPausedRef.current = true;
        stopAuto();
      }}
      onPointerLeave={() => {
        hoverPausedRef.current = false;
        restartAuto();
      }}
      className="py-16 md:py-24 relative scroll-mt-24 overflow-hidden"
      style={{
        paddingLeft: "clamp(20px, 6vw, 120px)",
        paddingRight: "clamp(20px, 6vw, 120px)",
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold tracking-widest text-[#8a7f83] uppercase">
              Cascading Template Showcase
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
            See All ({TEMPLATES_DATA.length})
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

        {/* Cascading Slider Track */}
        <div className="flex flex-col items-center gap-6 select-none">
          <div
            ref={trackRef}
            onPointerDown={handleTrackPointerDown}
            onPointerMove={handleTrackPointerMove}
            onPointerUp={handleTrackPointerUp}
            onPointerCancel={handleTrackPointerUp}
            className="relative w-full touch-pan-y cursor-grab active:cursor-grabbing"
            style={{
              height: "clamp(320px, min(56vh, 46vw), 520px)",
            }}
          >
            {filteredTemplates.map((template, idx) => {
              const isFav = Boolean(favorites[template.id]);
              const isDrivePro = template.logo === "drive";
              const svgString = templateSvgs[template.id] || "";
              const bgGrad = PANEL_BACKGROUNDS[idx % PANEL_BACKGROUNDS.length];

              return (
                <div
                  key={template.id}
                  ref={(el) => {
                    panelRefs.current[idx] = el;
                  }}
                  onClick={() => handlePanelClick(idx, template)}
                  className="absolute top-0 h-full rounded-[10px] overflow-hidden bg-[#1d1a1c] shadow-[0_20px_48px_-16px_rgba(29,26,28,0.34)] will-change-transform cursor-pointer"
                >
                  {/* Hero-sized Moving Window Interior */}
                  <div
                    ref={(el) => {
                      innerRefs.current[idx] = el;
                    }}
                    style={{ background: bgGrad }}
                    className="absolute top-0 left-1/2 h-full flex flex-col items-center justify-center p-6 sm:p-10 will-change-transform"
                  >
                    {/* Subtle Soft Aura behind QR */}
                    <div
                      aria-hidden="true"
                      className="absolute w-72 h-72 rounded-full bg-white/15 blur-3xl pointer-events-none"
                    />

                    {/* Top Floating Status Row inside Hero Window */}
                    <div className="absolute top-4 sm:top-5 inset-x-4 sm:inset-x-6 flex items-center justify-between z-10">
                      {isDrivePro ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[6px] bg-[#f39419] text-white text-[11px] font-bold uppercase tracking-wider shadow-xs">
                          <Crown className="w-3 h-3" />
                          PRO
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 rounded-[6px] bg-white/85 backdrop-blur-xs text-[#1d1a1c] text-[11.5px] font-semibold shadow-xs">
                          {template.category} · {template.type.toUpperCase()}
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
                        className={`w-8 h-8 rounded-full bg-white/90 text-[#1d1a1c] flex items-center justify-center shadow-xs cursor-pointer transition-transform hover:scale-105 ${
                          poppedId === template.id ? "animate-heart-pop" : ""
                        }`}
                      >
                        <Heart
                          className={`w-3.5 h-3.5 ${
                            isFav
                              ? "fill-[#ff4d5e] text-[#ff4d5e]"
                              : "text-[#1d1a1c]"
                          }`}
                        />
                      </button>
                    </div>

                    {/* Center Scannable QR Preview Plate */}
                    <div className="relative z-10 w-[160px] sm:w-[215px] aspect-square bg-white rounded-[14px] p-3 shadow-[0_20px_44px_rgba(29,26,28,0.3)] border border-white/60 transition-transform duration-500 hover:scale-[1.03]">
                      <div
                        className="w-full h-full pointer-events-none"
                        dangerouslySetInnerHTML={{ __html: svgString }}
                      />
                    </div>
                  </div>

                  {/* Bottom Dark Scrim for Crisp Caption */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(29,26,28,0.68) 0%, rgba(29,26,28,0.18) 32%, transparent 52%)",
                    }}
                  />

                  {/* Bottom Caption & Action Bar (fades out on side slivers) */}
                  <div
                    ref={(el) => {
                      capWrapRefs.current[idx] = el;
                    }}
                    className="absolute left-4 right-4 sm:left-6 sm:right-6 bottom-4 sm:bottom-6 z-10 flex items-end justify-between gap-3"
                  >
                    <div className="overflow-hidden min-w-0">
                      <span
                        ref={(el) => {
                          capSpanRefs.current[idx] = el;
                        }}
                        className="block text-white"
                      >
                        <span className="block font-sans font-semibold text-base sm:text-xl tracking-[-0.01em] leading-tight truncate">
                          {template.title}
                        </span>
                        <span className="block text-xs text-white/80 mt-0.5 truncate capitalize">
                          {template.moduleShape} modules · {template.eyeStyle} eyes
                        </span>
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleInspectTemplate(template);
                      }}
                      className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white hover:bg-[#f39419] text-[#1d1a1c] hover:text-white text-xs font-semibold shadow-md transition-colors cursor-pointer"
                    >
                      <span>{isDrivePro ? "Pro" : "Export"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Cascading Slider Controls (Prev / Counter / Next) */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prev}
              disabled={filteredTemplates.length <= 1}
              aria-label="Previous template"
              className="w-9 h-9 rounded-[7px] bg-[#1d1a1c]/12 hover:bg-[#1d1a1c] text-[#1d1a1c] hover:text-white disabled:opacity-40 flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            <span className="text-xs font-mono font-semibold tracking-wider text-[#5c5156] min-w-[60px] text-center">
              {currentCounter} / {totalCounter}
            </span>

            <button
              type="button"
              onClick={next}
              disabled={filteredTemplates.length <= 1}
              aria-label="Next template"
              className="w-9 h-9 rounded-[7px] bg-[#1d1a1c] hover:bg-[#f39419] text-white disabled:opacity-40 flex items-center justify-center shadow-xs transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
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
              event passes with infinite vector SVG export.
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
            {/* Top Peach Band */}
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

"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Link2,
  Layers,
  Palette,
  Download,
  Send,
  Check,
  Sparkles,
} from "lucide-react";
import { THEME_PRESETS } from "../data/theme-presets";
import {
  downloadPNG,
  downloadSVG,
  generateQRSVGString,
  type ModuleShape,
} from "../utils/qr-generator";
import {
  getEventImpactOrigin,
  useGlassTransition,
} from "./GlassTransitionProvider";
import { usePremiumToast } from "./PremiumToastProvider";

const CLOUD_IMAGE =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005635_6590354a-216c-40a2-9f84-93abe97dc7b1.png&w=2400&q=85";

interface HeroSlide {
  id: number;
  photo: string;
  photoPos: string;
  fallbackGradient: string;
  titleLines: string[];
  isTwoLine?: boolean;
  captionTitle: string;
  captionDesc: string;
  /** Rail index (0 = top, 1 = middle, 2 = bottom) */
  railIndex: number;
  themeIndex: number;
}

const SLIDES: HeroSlide[] = [
  {
    id: 0,
    photo:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005348_d02f5076-330a-4062-960b-b000a310d6e4.png&w=2400&q=85",
    photoPos: "center 62%",
    fallbackGradient:
      "linear-gradient(160deg, #54404a 0%, #8e616e 38%, #d69386 72%, #f7d9c6 100%)",
    titleLines: ["WELCOME TO QEVORAS"],
    captionTitle: "Discover Qevoras",
    captionDesc:
      "Craft scan-stopping 3D & vector QR codes with luxury eye geometries and infinite SVG clarity.",
    railIndex: 2,
    themeIndex: 0,
  },
  {
    id: 1,
    photo:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_2a7781a6-ffd1-48f1-bb19-051b67063047.png&w=2400&q=85",
    photoPos: "center 55%",
    fallbackGradient:
      "linear-gradient(160deg, #4b3844 0%, #7f5963 40%, #c98f7f 74%, #f7d9c6 100%)",
    titleLines: ["VECTOR QR STUDIO"],
    captionTitle: "Live Web Studio",
    captionDesc:
      "URLs, Google Drive, Wi-Fi, vCard & more — styled with curated editorial palettes in real time.",
    railIndex: 1,
    themeIndex: 1,
  },
  {
    id: 2,
    photo:
      "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20261115_005347_73725010-6ca6-46d8-a732-fc33275a02e0.png&w=2400&q=85",
    photoPos: "center 40%",
    fallbackGradient:
      "linear-gradient(160deg, #3f4352 0%, #6f6272 42%, #c9988d 76%, #f7d9c6 100%)",
    titleLines: ["PRIVATE", "OFFLINE"],
    isTwoLine: true,
    captionTitle: "Zero Tracking",
    captionDesc:
      "100% on-device generation with zero redirects, zero subscriptions, and permanent static codes.",
    railIndex: 0,
    themeIndex: 2,
  },
];

// Rail thumbnail order: top (slide 2), middle (slide 1), bottom (slide 0)
const RAIL_SLIDE_MAP = [2, 1, 0];

const FORMAT_OPTIONS = [
  { id: "url", label: "Website URL", desc: "Direct permanent link" },
  { id: "drive", label: "Google Drive", desc: "Videos, photos & folders" },
  { id: "wifi", label: "Wi-Fi Network", desc: "Instant guest connect" },
  { id: "vcard", label: "Digital vCard", desc: "Executive contact card" },
  { id: "email", label: "Email Message", desc: "Pre-filled mailto link" },
  { id: "text", label: "Plain Text", desc: "Notes, passes & events" },
];

function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function HeroSection() {
  const { triggerTransition } = useGlassTransition();
  const { showPremiumToast } = usePremiumToast();

  // Slide & misty wipe state
  const [currentSlide, setCurrentSlide] = useState(0);
  const [prevSlide, setPrevSlide] = useState<number | null>(null);
  const [wipeProgress, setWipeProgress] = useState(1);
  const [introReady, setIntroReady] = useState(false);
  const [captionVisible, setCaptionVisible] = useState(false);

  // Viewport dimensions for responsive rail geometry
  const [vw, setVw] = useState(1440);
  const [vh, setVh] = useState(900);

  // Scroll choreography refs (zero React re-render on scroll)
  const slideStackRef = useRef<HTMLDivElement | null>(null);
  const bottomCloudRef = useRef<HTMLDivElement | null>(null);
  const topCloudRef = useRef<HTMLDivElement | null>(null);
  const railRef = useRef<HTMLDivElement | null>(null);
  const wipeRafRef = useRef<number | null>(null);
  const captionTimerRef = useRef<number | null>(null);

  // Command bar state
  const [quickUrl, setQuickUrl] = useState("https://www.qevoras.com/");
  const [selectedFormat, setSelectedFormat] = useState("Website URL");
  const [selectedThemeIdx, setSelectedThemeIdx] = useState(0);
  const [selectedShape, setSelectedShape] = useState<ModuleShape>("rounded");
  const [activeField, setActiveField] = useState<string>("format");
  const [openPopover, setOpenPopover] = useState<"format" | "style" | "export" | null>(null);
  const [exportedFeedback, setExportedFeedback] = useState<string | null>(null);
  const barRef = useRef<HTMLDivElement | null>(null);

  const currentTheme = THEME_PRESETS[selectedThemeIdx];

  const quickQrSvg = useMemo(() => {
    return generateQRSVGString({
      text: quickUrl.trim() || "https://www.qevoras.com/",
      fgColor: currentTheme.qrColor,
      bgColor: "#FFFFFF",
      moduleShape: selectedShape,
      eyeStyle: "rounded",
      logo: "qevoras",
    });
  }, [quickUrl, currentTheme.qrColor, selectedShape]);

  const railThumbSvgs = useMemo(() => {
    return RAIL_SLIDE_MAP.map((slideIdx) => {
      const theme = THEME_PRESETS[SLIDES[slideIdx].themeIndex];
      return generateQRSVGString({
        text: "https://www.qevoras.com/",
        fgColor: theme.qrColor,
        bgColor: "#FFFFFF",
        moduleShape: slideIdx === 0 ? "rounded" : slideIdx === 1 ? "dots" : "square",
        eyeStyle: "rounded",
        logo: "qevoras",
      });
    });
  }, []);

  useEffect(() => {
    const updateSize = () => {
      setVw(window.innerWidth);
      setVh(window.innerHeight);
    };
    updateSize();
    window.addEventListener("resize", updateSize, { passive: true });

    const t1 = window.setTimeout(() => setIntroReady(true), 220);
    const t2 = window.setTimeout(() => setCaptionVisible(true), 880);

    return () => {
      window.removeEventListener("resize", updateSize);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  const goToSlide = (nextIdx: number) => {
    if (nextIdx === currentSlide) return;

    if (wipeRafRef.current !== null) {
      cancelAnimationFrame(wipeRafRef.current);
    }
    if (captionTimerRef.current !== null) {
      window.clearTimeout(captionTimerRef.current);
    }

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setPrevSlide(null);
      setCurrentSlide(nextIdx);
      setWipeProgress(1);
      setCaptionVisible(true);
      return;
    }

    setPrevSlide(currentSlide);
    setCurrentSlide(nextIdx);
    setWipeProgress(0);
    setCaptionVisible(false);

    const duration = 1250;
    const start = performance.now();

    const animateWipe = (now: number) => {
      const raw = Math.min(1, (now - start) / duration);
      const eased = easeInOutCubic(raw);
      setWipeProgress(eased);

      if (raw < 1) {
        wipeRafRef.current = requestAnimationFrame(animateWipe);
      } else {
        setPrevSlide(null);
        wipeRafRef.current = null;
      }
    };

    wipeRafRef.current = requestAnimationFrame(animateWipe);
    captionTimerRef.current = window.setTimeout(() => {
      setCaptionVisible(true);
    }, 650);
  };

  // Auto-advance every 5.2s
  useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      setCurrentSlide((curr) => {
        const next = (curr + 1) % SLIDES.length;
        window.setTimeout(() => goToSlide(next), 0);
        return curr;
      });
    }, 5200);
    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentSlide]);

  // Scroll choreography
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const winH = window.innerHeight || 900;

      if (slideStackRef.current) {
        slideStackRef.current.style.transform = `translate3d(0, ${y * 0.42}px, 0)`;
      }
      if (bottomCloudRef.current) {
        const scale = 1 + (0.35 * y) / winH;
        bottomCloudRef.current.style.transform = `translate3d(0, ${-y * 0.38}px, 0) scale(${scale.toFixed(3)})`;
      }
      if (topCloudRef.current) {
        const op = Math.min(1, y / (0.45 * winH));
        topCloudRef.current.style.opacity = `${op.toFixed(3)}`;
        topCloudRef.current.style.transform = `translate3d(0, ${-y * 0.2}px, 0)`;
      }
      if (railRef.current) {
        const railOp = Math.max(0, 1 - y / (0.5 * winH));
        railRef.current.style.opacity = `${railOp.toFixed(3)}`;
        railRef.current.style.transform = `translate3d(0, ${y * 0.2}px, 0)`;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close popovers on outside click
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        setOpenPopover(null);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    return () => document.removeEventListener("mousedown", handleOutside);
  }, []);

  // Responsive concentric right-rail geometry (clamped to both vw and vh so it never hits the command bar)
  const effectiveHeroH = Math.max(680, vh);
  const maxRailHeight = Math.max(210, effectiveHeroH * 0.44);
  const rawActive = Math.max(88, Math.min(176, vw * 0.11));
  const rawInactive = Math.max(44, Math.min(86, vw * 0.052));
  const thumbGap = Math.max(8, Math.min(16, vw * 0.009));
  const totalRawRail = rawActive + rawInactive * 2 + thumbGap * 2;
  const railScale = totalRawRail > maxRailHeight ? maxRailHeight / totalRawRail : 1;

  const activeSize = Math.round(rawActive * railScale);
  const inactiveSize = Math.round(rawInactive * railScale);
  const scaledGap = Math.round(thumbGap * railScale);

  const activeRailIndex = SLIDES[currentSlide].railIndex;
  const railCenterX = vw >= 1024 ? vw * 0.855 : vw * 0.86;
  const railStartTop = Math.round(74 + Math.min(72, effectiveHeroH * 0.08));

  const railPositions = RAIL_SLIDE_MAP.map((_, idx) => {
    let top = railStartTop;
    for (let j = 0; j < idx; j++) {
      top += (j === activeRailIndex ? activeSize : inactiveSize) + scaledGap;
    }
    const size = idx === activeRailIndex ? activeSize : inactiveSize;
    return {
      top,
      size,
      centerY: top + size / 2,
      left: railCenterX - size / 2,
    };
  });

  const activePos = railPositions[activeRailIndex];
  const innerRingR = activeSize / 2 + Math.min(76, vw * 0.048);
  const outerRingR = activeSize / 2 + Math.min(156, vw * 0.102);
  const connectorWidth = Math.max(36, Math.min(72, vw * 0.045));
  const connectorRightGap = Math.max(8, vw * 0.008);
  const connectorLeft = activePos.left - connectorRightGap - connectorWidth;

  // Mask gradient for misty right-to-left wipe
  const maskOpaqueStop = wipeProgress * 135 - 35;
  const maskMidStop = wipeProgress * 135 - 17.5;
  const maskTransparentStop = wipeProgress * 135;
  const wipeMask =
    prevSlide !== null
      ? `linear-gradient(to left, rgba(0,0,0,1) ${maskOpaqueStop}%, rgba(0,0,0,0.6) ${maskMidStop}%, rgba(0,0,0,0) ${maskTransparentStop}%)`
      : undefined;

  const mistOpacity =
    prevSlide !== null ? Math.sin(Math.PI * wipeProgress) * 0.95 : 0;
  const mistLeftPercent = 100 - wipeProgress * 115;

  const handleLaunchStudio = (e: React.MouseEvent<HTMLButtonElement>) => {
    setOpenPopover(null);
    const { origin, isKeyboard } = getEventImpactOrigin(e);
    triggerTransition({
      href: "#studio",
      label: "Interactive Studio",
      origin,
      isKeyboard,
    });
  };

  const handleQuickExport = (kind: "svg" | "png") => {
    if (kind === "svg") {
      downloadSVG(quickQrSvg, "qevoras-hero-qr.svg");
      setExportedFeedback("SVG Downloaded ✓");
    } else {
      downloadPNG(quickQrSvg, "qevoras-hero-qr.png", 2048);
      setExportedFeedback("2048px PNG Downloaded ✓");
    }
    window.setTimeout(() => setExportedFeedback(null), 2200);
  };

  const activeSlide = SLIDES[currentSlide];

  return (
    <section
      aria-label="Qevoras Hero Showcase"
      className="relative w-full min-h-[100svh] sm:h-screen sm:min-h-[680px] overflow-hidden select-none bg-[#54404a] flex flex-col justify-between"
    >
      {/* 1. Stacked Full-Bleed Slides */}
      <div
        ref={slideStackRef}
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        {SLIDES.map((slide, idx) => {
          const isCurrent = idx === currentSlide;
          const isPrev = idx === prevSlide;
          if (!isCurrent && !isPrev) return null;

          const isIncoming = isCurrent && prevSlide !== null;
          const photoScale = isIncoming
            ? 1.12 - 0.08 * wipeProgress
            : isPrev
              ? 1.04 + 0.05 * wipeProgress
              : 1.04;
          const photoShiftX = isIncoming
            ? 2 * (1 - wipeProgress)
            : isPrev
              ? -2 * wipeProgress
              : 0;

          const titleFontSize = slide.isTwoLine
            ? "clamp(46px, 9.2vw, 152px)"
            : "clamp(38px, 7.8vw, 134px)";

          return (
            <div
              key={slide.id}
              className="absolute inset-0 w-full h-full"
              style={{
                zIndex: isCurrent ? 2 : 1,
                WebkitMaskImage: isIncoming ? wipeMask : undefined,
                maskImage: isIncoming ? wipeMask : undefined,
              }}
            >
              {/* Photo + Sunset Mauve Fallback Layer */}
              <div
                className="absolute -inset-[3%] bg-cover will-change-transform"
                style={{
                  backgroundImage: `url("${slide.photo}"), ${slide.fallbackGradient}`,
                  backgroundPosition: slide.photoPos,
                  transform: `translate3d(${photoShiftX}%, 0, 0) scale(${photoScale})`,
                }}
              />

              {/* Top Mauve Tint Band behind Navbar */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(180deg, rgba(84,64,74,0.46) 0%, rgba(84,64,74,0.14) 30%, transparent 54%)",
                }}
              />

              {/* Giant Gradient-Faded Urbanist 700 Title (wipes together with photo) */}
              <div
                className={`absolute pointer-events-none z-[4] px-5 sm:px-0 ${
                  slide.isTwoLine
                    ? "left-0 sm:left-[6vw] top-[92px] sm:top-[calc(74px+4.5vh)] max-w-[92vw] sm:max-w-[70vw]"
                    : "left-0 sm:left-[2.6vw] top-[92px] sm:top-[calc(74px+3vh)] max-w-[94vw] sm:max-w-[74vw] lg:max-w-none"
                }`}
              >
                {slide.id === 0 ? (
                  <h1
                    className="font-sans font-bold uppercase tracking-[-0.02em] lg:whitespace-nowrap"
                    style={{
                      fontSize: titleFontSize,
                      lineHeight: slide.isTwoLine ? 0.95 : 0.92,
                    }}
                  >
                    {slide.titleLines.map((line, lineIdx) => (
                      <span key={lineIdx} className="block">
                        {line.split(" ").map((word, wIdx) => (
                          <span
                            key={wIdx}
                            className="inline-block overflow-hidden mr-[0.22em] align-bottom"
                          >
                            <span
                              className="hero-metal-word"
                              style={{
                                transform: introReady
                                  ? "translateY(0%)"
                                  : "translateY(105%)",
                                transition: `transform 1150ms cubic-bezier(.16,1,.3,1) ${wIdx * 90}ms`,
                              }}
                            >
                              {word}
                            </span>
                          </span>
                        ))}
                      </span>
                    ))}
                  </h1>
                ) : (
                  <div
                    aria-hidden="true"
                    className="font-sans font-bold uppercase tracking-[-0.02em] lg:whitespace-nowrap"
                    style={{
                      fontSize: titleFontSize,
                      lineHeight: slide.isTwoLine ? 0.95 : 0.92,
                    }}
                  >
                    {slide.titleLines.map((line, lineIdx) => (
                      <span key={lineIdx} className="block">
                        {line.split(" ").map((word, wIdx) => (
                          <span
                            key={wIdx}
                            className="inline-block overflow-hidden mr-[0.22em] align-bottom"
                          >
                            <span className="hero-metal-word">{word}</span>
                          </span>
                        ))}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* 2. Mist Band Riding Along the Wipe Edge */}
      {prevSlide !== null && (
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 z-[6] pointer-events-none"
          style={{
            width: "34vw",
            left: `${mistLeftPercent}%`,
            opacity: mistOpacity,
            filter: "blur(10px)",
            background:
              "radial-gradient(ellipse at center, rgba(255,236,226,0.78) 0%, rgba(255,236,226,0.32) 45%, transparent 75%)",
          }}
        />
      )}

      {/* 3. Volumetric Screen-Blended Drifting Clouds */}
      <div
        ref={bottomCloudRef}
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] -bottom-[6%] h-[78%] z-[7] pointer-events-none mix-blend-screen will-change-transform"
      >
        <div
          className="cloud-front absolute inset-0 bg-cover bg-bottom opacity-95"
          style={{
            backgroundImage: `url("${CLOUD_IMAGE}")`,
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, black 38%, black 100%)",
            maskImage:
              "linear-gradient(180deg, transparent 0%, black 38%, black 100%)",
          }}
        />
        <div
          className="cloud-back absolute inset-0 bg-cover bg-bottom opacity-85"
          style={{
            backgroundImage: `url("${CLOUD_IMAGE}")`,
            WebkitMaskImage:
              "linear-gradient(180deg, transparent 0%, black 38%, black 100%)",
            maskImage:
              "linear-gradient(180deg, transparent 0%, black 38%, black 100%)",
          }}
        />
      </div>

      {/* Top Flipped Cloud Layer (fades in on scroll) */}
      <div
        ref={topCloudRef}
        aria-hidden="true"
        className="absolute -left-[4%] -right-[4%] -top-[30%] h-[80%] z-[7] pointer-events-none mix-blend-screen opacity-0 will-change-transform"
      >
        <div
          className="w-full h-full bg-cover bg-top -scale-y-100"
          style={{
            backgroundImage: `url("${CLOUD_IMAGE}")`,
            WebkitMaskImage:
              "linear-gradient(0deg, transparent 0%, black 42%, black 100%)",
            maskImage:
              "linear-gradient(0deg, transparent 0%, black 42%, black 100%)",
          }}
        />
      </div>

      {/* Bottom Peach Fade Melting Seamlessly into #f7d9c6 */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[46%] z-[8] pointer-events-none"
        style={{
          background:
            "linear-gradient(180deg, rgba(247,217,198,0) 0%, rgba(247,217,198,0.45) 45%, rgba(247,217,198,0.92) 82%, #f7d9c6 100%)",
        }}
      />

      {/* 4A. Desktop & Tablet Right Rail (>= 640px): Concentric Rings + Vertical Thumbnails + LG Caption */}
      <div
        ref={railRef}
        className="hidden sm:block absolute inset-0 z-[10] pointer-events-none will-change-transform"
      >
        {[innerRingR, outerRingR].map((radius, rIdx) => (
          <div
            key={rIdx}
            aria-hidden="true"
            className="absolute rounded-full border-[1.6px] border-white/50 pointer-events-none"
            style={{
              width: `${radius * 2}px`,
              height: `${radius * 2}px`,
              left: `${railCenterX - radius}px`,
              top: `${activePos.centerY - radius}px`,
              opacity: introReady ? 1 : 0,
              transition:
                "top 900ms cubic-bezier(.65,0,.35,1), left 900ms cubic-bezier(.65,0,.35,1), width 900ms cubic-bezier(.65,0,.35,1), height 900ms cubic-bezier(.65,0,.35,1), opacity 900ms ease",
            }}
          />
        ))}

        {/* Horizontal White Connector Bar (lg+ to prevent tablet title overlap) */}
        <div
          aria-hidden="true"
          className="hidden lg:block absolute h-[3px] rounded-full bg-white/95"
          style={{
            width: `${connectorWidth}px`,
            left: `${connectorLeft}px`,
            top: `${activePos.centerY - 1.5}px`,
            transformOrigin: "right center",
            transform: captionVisible ? "scaleX(1)" : "scaleX(0)",
            transition:
              "top 900ms cubic-bezier(.65,0,.35,1), left 900ms cubic-bezier(.65,0,.35,1), transform 550ms cubic-bezier(.16,1,.3,1)",
          }}
        />

        {/* Caption Block Left of Connector (lg+) */}
        <div
          className="hidden lg:flex items-center gap-4 absolute"
          style={{
            right: `${Math.max(16, vw - connectorLeft + 18)}px`,
            top: `${activePos.centerY}px`,
            transform: "translateY(-50%)",
            transition: "top 900ms cubic-bezier(.65,0,.35,1)",
          }}
        >
          <div
            className="text-right max-w-[255px]"
            style={{
              clipPath: captionVisible
                ? "inset(0 0% 0 0)"
                : "inset(0 100% 0 0)",
              transition: "clip-path 900ms cubic-bezier(.16,1,.3,1)",
            }}
          >
            <div
              className="font-sans font-light text-white leading-tight"
              style={{
                fontSize: "clamp(24px, 2.5vw, 38px)",
                textShadow: "0 4px 20px rgba(45,25,35,0.35)",
              }}
            >
              {activeSlide.captionTitle}
            </div>
            <p
              className="mt-1.5 text-white/88 leading-snug"
              style={{
                fontSize: "clamp(12px, 1vw, 14.5px)",
                textShadow: "0 2px 12px rgba(45,25,35,0.3)",
              }}
            >
              {activeSlide.captionDesc}
            </p>
          </div>

          <div
            aria-hidden="true"
            className="w-[3px] rounded-full bg-white/95 shrink-0"
            style={{
              height: `${Math.max(76, Math.min(104, vw * 0.062))}px`,
              transformOrigin: "top center",
              transform: captionVisible ? "scaleY(1)" : "scaleY(0)",
              transition: "transform 600ms cubic-bezier(.16,1,.3,1)",
            }}
          />
        </div>

        {/* Three Round Interactive Thumbnails */}
        {RAIL_SLIDE_MAP.map((slideIdx, railIdx) => {
          const pos = railPositions[railIdx];
          const isLit = railIdx === activeRailIndex;
          const theme = THEME_PRESETS[SLIDES[slideIdx].themeIndex];

          return (
            <button
              key={slideIdx}
              type="button"
              onClick={() => goToSlide(slideIdx)}
              aria-label={`View slide: ${SLIDES[slideIdx].captionTitle}`}
              aria-pressed={isLit}
              className="pointer-events-auto absolute rounded-full border-[3px] border-white/92 bg-white overflow-hidden p-2 flex items-center justify-center group cursor-pointer hover:scale-[1.07]"
              style={{
                top: `${pos.top}px`,
                left: `${pos.left}px`,
                width: `${pos.size}px`,
                height: `${pos.size}px`,
                background: `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})`,
                boxShadow: isLit
                  ? "0 0 0 8px rgba(255,255,255,0.52), 0 14px 34px rgba(60,30,30,0.32)"
                  : "0 10px 26px rgba(60,30,30,0.28)",
                transform: introReady ? "scale(1)" : "scale(0)",
                transition: `top 900ms cubic-bezier(.65,0,.35,1), left 900ms cubic-bezier(.65,0,.35,1), width 900ms cubic-bezier(.65,0,.35,1), height 900ms cubic-bezier(.65,0,.35,1), box-shadow 500ms ease, transform 700ms cubic-bezier(.16,1,.3,1) ${350 + railIdx * 140}ms`,
              }}
            >
              <div
                className="w-[74%] h-[74%] bg-white rounded-full p-1 shadow-xs flex items-center justify-center overflow-hidden"
                dangerouslySetInnerHTML={{ __html: railThumbSvgs[railIdx] }}
              />
            </button>
          );
        })}
      </div>

      {/* 4B. Mobile Safe-Flow Content Spacer & Horizontal Thumbnail Switcher (< 640px) */}
      <div className="sm:hidden relative z-[12] mt-auto pt-[205px] px-5 pb-4 flex flex-col items-start gap-4">
        <div className="flex items-center gap-3 max-w-[300px]">
          <div className="w-[3px] h-11 rounded-full bg-white/90 shrink-0" />
          <div>
            <div
              className="font-sans font-light text-white text-xl leading-tight"
              style={{ textShadow: "0 3px 14px rgba(45,25,35,0.35)" }}
            >
              {activeSlide.captionTitle}
            </div>
            <p
              className="text-xs text-white/88 leading-snug mt-0.5"
              style={{ textShadow: "0 2px 10px rgba(45,25,35,0.3)" }}
            >
              {activeSlide.captionDesc}
            </p>
          </div>
        </div>

        {/* Centered Mobile Slide Thumbnails with Luminous Halo */}
        <div className="w-full flex items-center justify-center gap-4 py-1">
          {RAIL_SLIDE_MAP.map((slideIdx, railIdx) => {
            const isLit = railIdx === activeRailIndex;
            const theme = THEME_PRESETS[SLIDES[slideIdx].themeIndex];
            return (
              <button
                key={slideIdx}
                type="button"
                onClick={() => goToSlide(slideIdx)}
                aria-label={`View slide: ${SLIDES[slideIdx].captionTitle}`}
                aria-pressed={isLit}
                className={`rounded-full border-[2.5px] border-white/92 overflow-hidden p-1.5 flex items-center justify-center transition-all duration-500 cursor-pointer ${
                  isLit ? "w-[74px] h-[74px]" : "w-[50px] h-[50px] opacity-85"
                }`}
                style={{
                  background: `linear-gradient(135deg, ${theme.gradient[0]}, ${theme.gradient[1]})`,
                  boxShadow: isLit
                    ? "0 0 0 6px rgba(255,255,255,0.48), 0 10px 24px rgba(60,30,30,0.3)"
                    : "0 6px 16px rgba(60,30,30,0.22)",
                }}
              >
                <div
                  className="w-[74%] h-[74%] bg-white rounded-full p-1 flex items-center justify-center overflow-hidden"
                  dangerouslySetInnerHTML={{ __html: railThumbSvgs[railIdx] }}
                />
              </button>
            );
          })}
        </div>
      </div>

      {/* 5. Floating White Quick-Studio Command Bar (in-flow on mobile, anchored bottom on sm+) */}
      <div
        ref={barRef}
        className="relative sm:absolute sm:left-1/2 z-[15] w-[calc(100%-32px)] max-w-[900px] sm:w-[min(900px,calc(100%-40px))] mx-auto mb-8 sm:mb-0 sm:bottom-[clamp(40px,10vh,120px)]"
        style={{
          opacity: introReady ? 1 : 0,
          transform:
            vw < 640
              ? introReady
                ? "translateY(0px)"
                : "translateY(24px)"
              : introReady
                ? "translate(-50%, 0px)"
                : "translate(-50%, 30px)",
          transition:
            "opacity 1000ms cubic-bezier(.16,1,.3,1) 300ms, transform 1000ms cubic-bezier(.16,1,.3,1) 300ms",
        }}
      >
        <div className="relative bg-white/94 backdrop-blur-md rounded-[20px] sm:rounded-[26px] shadow-[0_18px_60px_rgba(120,70,60,0.18)] p-2.5 sm:px-3.5 sm:py-2.5 sm:h-[90px] grid grid-cols-2 sm:flex sm:items-center gap-2 sm:gap-1.5">
          {/* Field 1: Destination URL (1.35x wider on sm+) */}
          <div
            onClick={() => {
              setActiveField("url");
              setOpenPopover(null);
            }}
            className={`col-span-2 sm:col-span-1 sm:flex-[1.35] px-3.5 py-2.5 sm:h-[72px] rounded-[14px] flex flex-col justify-center transition-all duration-200 cursor-text ${
              activeField === "url"
                ? "bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]"
                : "hover:bg-white/85"
            }`}
          >
            <div className="flex items-center gap-2 text-[#1d1a1c]">
              <Link2 className="w-4 h-4 shrink-0 text-[#5c5156]" aria-hidden="true" />
              <span className="text-[16px] sm:text-[19px] font-medium leading-tight">
                Destination
              </span>
            </div>
            <input
              type="text"
              value={quickUrl}
              onChange={(e) => setQuickUrl(e.target.value)}
              aria-label="Quick QR Destination URL"
              placeholder="https://www.qevoras.com/"
              className="mt-0.5 pl-6 text-[13px] text-[#5c5156] bg-transparent outline-none truncate w-full placeholder:text-[#8a7f83]"
            />
          </div>

          {/* Field 2: Format Popover Trigger */}
          <button
            type="button"
            onClick={() => {
              setActiveField("format");
              setOpenPopover(openPopover === "format" ? null : "format");
            }}
            className={`sm:flex-1 px-3 py-2.5 sm:px-3.5 sm:h-[72px] rounded-[14px] flex flex-col justify-center text-left transition-all duration-200 cursor-pointer min-w-0 ${
              activeField === "format" || openPopover === "format"
                ? "bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]"
                : "hover:bg-white/85"
            }`}
          >
            <div className="flex items-center gap-2 text-[#1d1a1c]">
              <Layers className="w-4 h-4 shrink-0 text-[#5c5156]" aria-hidden="true" />
              <span className="text-[16px] sm:text-[19px] font-medium leading-tight">
                Format
              </span>
            </div>
            <span className="mt-0.5 pl-6 text-[12.5px] sm:text-[13px] text-[#8a7f83] truncate w-full">
              {selectedFormat}
            </span>
          </button>

          {/* Field 3: Style & Palette Popover Trigger */}
          <button
            type="button"
            onClick={() => {
              setActiveField("style");
              setOpenPopover(openPopover === "style" ? null : "style");
            }}
            className={`sm:flex-1 px-3 py-2.5 sm:px-3.5 sm:h-[72px] rounded-[14px] flex flex-col justify-center text-left transition-all duration-200 cursor-pointer min-w-0 ${
              activeField === "style" || openPopover === "style"
                ? "bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]"
                : "hover:bg-white/85"
            }`}
          >
            <div className="flex items-center gap-2 text-[#1d1a1c]">
              <Palette className="w-4 h-4 shrink-0 text-[#5c5156]" aria-hidden="true" />
              <span className="text-[16px] sm:text-[19px] font-medium leading-tight">
                Style
              </span>
            </div>
            <span className="mt-0.5 pl-6 text-[12.5px] sm:text-[13px] text-[#8a7f83] truncate capitalize w-full">
              {selectedShape} · {currentTheme.name.split(" ")[0]}
            </span>
          </button>

          {/* Field 4: Instant Export Trigger */}
          <button
            type="button"
            onClick={() => {
              setActiveField("export");
              setOpenPopover(openPopover === "export" ? null : "export");
            }}
            className={`col-span-2 sm:col-span-1 sm:flex-1 px-3.5 py-2.5 sm:h-[72px] rounded-[14px] flex flex-col justify-center text-left transition-all duration-200 cursor-pointer min-w-0 ${
              activeField === "export" || openPopover === "export"
                ? "bg-white shadow-[0_8px_24px_rgba(120,80,70,0.14)]"
                : "hover:bg-white/85"
            }`}
          >
            <div className="flex items-center gap-2 text-[#1d1a1c]">
              <Download className="w-4 h-4 shrink-0 text-[#5c5156]" aria-hidden="true" />
              <span className="text-[16px] sm:text-[19px] font-medium leading-tight">
                Export
              </span>
            </div>
            <span className="mt-0.5 pl-6 text-[12.5px] sm:text-[13px] text-[#8a7f83] truncate w-full">
              {exportedFeedback || "Vector SVG / PNG"}
            </span>
          </button>

          {/* Black Square Launch Button */}
          <button
            type="button"
            onClick={handleLaunchStudio}
            aria-label="Open Live Interactive Studio"
            title="Open Full Interactive Studio"
            className="col-span-2 sm:col-span-1 w-full sm:w-[46px] h-[44px] sm:h-[46px] rounded-[11px] bg-[#1d1a1c] hover:bg-[#4a0f3a] text-white flex items-center justify-center gap-2 shrink-0 sm:ml-1 transition-all duration-200 hover:scale-[1.02] sm:hover:scale-110 sm:hover:-rotate-8 shadow-md cursor-pointer"
          >
            <Send className="w-4 h-4" aria-hidden="true" />
            <span className="sm:hidden text-sm font-semibold">Open Live Studio</span>
          </button>

          {/* Format Popover (opens upward so it never clips at hero bottom) */}
          {openPopover === "format" && (
            <div className="absolute left-0 sm:left-[24%] bottom-[calc(100%+12px)] w-full sm:w-[320px] bg-white rounded-[18px] p-4 shadow-[0_24px_64px_rgba(84,64,74,0.28)] border border-[#1d1a1c]/8 z-30">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#8a7f83] px-2 pb-2">
                Select QR Payload Format
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {FORMAT_OPTIONS.map((fmt) => {
                  const active = selectedFormat === fmt.label;
                  const isDrivePro = fmt.id === "drive";
                  return (
                    <button
                      key={fmt.id}
                      type="button"
                      onClick={() => {
                        if (isDrivePro) {
                          setOpenPopover(null);
                          showPremiumToast("Google Drive QR");
                          return;
                        }
                        setSelectedFormat(fmt.label);
                        setOpenPopover("style");
                        setActiveField("style");
                      }}
                      className={`p-2.5 rounded-[12px] text-left transition-colors cursor-pointer ${
                        active
                          ? "bg-[#1d1a1c] text-white"
                          : "bg-[#fdf4ee] hover:bg-[#f7d9c6]/60 text-[#1d1a1c]"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-sm font-semibold">{fmt.label}</span>
                        {isDrivePro && (
                          <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase rounded bg-[#f39419] text-white">
                            PRO
                          </span>
                        )}
                      </div>
                      <div
                        className={`text-[11px] ${
                          active ? "text-white/75" : "text-[#8a7f83]"
                        }`}
                      >
                        {isDrivePro ? "Coming in Pro version" : fmt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Style & Live QR Preview Popover (opens upward) */}
          {openPopover === "style" && (
            <div className="absolute right-0 sm:right-[14%] bottom-[calc(100%+12px)] w-full sm:w-[370px] bg-white rounded-[18px] p-4 shadow-[0_24px_64px_rgba(84,64,74,0.28)] border border-[#1d1a1c]/8 z-30">
              <div className="flex items-center gap-4">
                <div
                  className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 rounded-[12px] p-2 border border-[#1d1a1c]/10 bg-white shadow-xs"
                  dangerouslySetInnerHTML={{ __html: quickQrSvg }}
                />
                <div className="flex-1 space-y-3 min-w-0">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83] mb-1.5">
                      Module Shape
                    </div>
                    <div className="flex gap-1">
                      {(["rounded", "dots", "square"] as ModuleShape[]).map(
                        (shape) => (
                          <button
                            key={shape}
                            type="button"
                            onClick={() => setSelectedShape(shape)}
                            className={`flex-1 py-1.5 text-xs rounded-[8px] capitalize font-medium transition-colors cursor-pointer ${
                              selectedShape === shape
                                ? "bg-[#1d1a1c] text-white"
                                : "bg-[#fdf4ee] text-[#5c5156] hover:bg-[#f7d9c6]/70"
                            }`}
                          >
                            {shape}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8a7f83] mb-1.5">
                      Editorial Palette
                    </div>
                    <div className="flex items-center gap-2 flex-wrap">
                      {THEME_PRESETS.slice(0, 5).map((preset, idx) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setSelectedThemeIdx(idx)}
                          title={preset.name}
                          className={`w-7 h-7 rounded-full border-2 transition-transform cursor-pointer ${
                            selectedThemeIdx === idx
                              ? "scale-110 border-[#1d1a1c]"
                              : "border-white shadow-xs hover:scale-105"
                          }`}
                          style={{ backgroundColor: preset.qrColor }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Instant Export Popover (opens upward) */}
          {openPopover === "export" && (
            <div className="absolute right-0 bottom-[calc(100%+12px)] w-full sm:w-[300px] bg-white rounded-[18px] p-4 shadow-[0_24px_64px_rgba(84,64,74,0.28)] border border-[#1d1a1c]/8 z-30 space-y-2.5">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-[#8a7f83]">
                <span>Instant On-Device Export</span>
                <Sparkles className="w-3.5 h-3.5 text-[#f39419]" />
              </div>
              <button
                type="button"
                onClick={() => handleQuickExport("svg")}
                className="w-full py-2.5 px-4 rounded-[12px] bg-[#f39419] hover:bg-[#df8410] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download Infinite Vector SVG</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickExport("png")}
                className="w-full py-2.5 px-4 rounded-[12px] bg-[#1d1a1c] hover:bg-[#322b2f] text-white font-semibold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                <span>Download 2048px PNG</span>
              </button>
              {exportedFeedback && (
                <div className="flex items-center justify-center gap-1.5 text-xs font-semibold text-[#1b5e36] pt-1">
                  <Check className="w-3.5 h-3.5" />
                  <span>{exportedFeedback}</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

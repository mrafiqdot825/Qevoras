"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  Menu,
  X,
  Home,
  Compass,
  Layers,
  Smartphone,
  Flashlight,
  FlashlightOff,
  ChevronDown,
  Globe,
} from "lucide-react";
import {
  getEventImpactOrigin,
  useGlassTransition,
} from "./GlassTransitionProvider";
import { useFlashlight } from "./FlashlightProvider";
import { QevorasWordmark } from "./QevorasWordmark";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [activeTab, setActiveTab] = useState(
    pathname === "/contact" ? "Contact" : "Overview",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSolid, setIsSolid] = useState(false);
  const { triggerTransition } = useGlassTransition();
  const { isActive: isFlashlightOn, toggle: toggleFlashlight } =
    useFlashlight();

  const resolveHref = (hash: string) => {
    if (hash.startsWith("/")) return hash;
    if (hash === "#") return isHome ? "#" : "/";
    return isHome ? hash : `/${hash}`;
  };

  const navLinks = [
    { label: "Studio", href: resolveHref("#studio") },
    { label: "Templates", href: resolveHref("#templates") },
    { label: "Features", href: resolveHref("#features") },
    { label: "FAQ", href: resolveHref("#faq") },
    { label: "Contact", href: "/contact" },
  ];

  const allMobileLinks = [
    { label: "Overview", href: resolveHref("#") },
    { label: "Live Studio", href: resolveHref("#studio") },
    { label: "Templates", href: resolveHref("#templates") },
    { label: "Features", href: resolveHref("#features") },
    { label: "Customization", href: resolveHref("#customization") },
    { label: "Print & Vector", href: resolveHref("#vector-quality") },
    { label: "Privacy", href: resolveHref("#privacy") },
    { label: "FAQ", href: resolveHref("#faq") },
    { label: "Contact", href: "/contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    label: string,
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }

    e.preventDefault();
    const { origin, isKeyboard } = getEventImpactOrigin(e);
    triggerTransition({
      href,
      label,
      origin,
      isKeyboard,
      onNavigate: () => {
        setActiveTab(label);
        if (mobileMenuOpen) setMobileMenuOpen(false);
      },
    });
  };

  useEffect(() => {
    const handleScroll = () => {
      const threshold = window.innerHeight * 0.3;
      setIsSolid(window.scrollY > threshold);

      if (!isHome) {
        setActiveTab(pathname === "/contact" ? "Contact" : "Overview");
        return;
      }

      const sections = [
        { id: "download", name: "Download" },
        { id: "faq", name: "FAQ" },
        { id: "templates", name: "Templates" },
        { id: "studio", name: "Studio" },
        { id: "customization", name: "Features" },
        { id: "features", name: "Features" },
      ];

      const scrollPos = window.scrollY + 180;
      for (const section of sections) {
        const el = document.getElementById(section.id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveTab(section.name);
          return;
        }
      }
      if (window.scrollY < 200) {
        setActiveTab("Overview");
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHome, pathname]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[80] h-[74px] flex items-center transition-[background-color,color,border-color] duration-500 border-b ${
          isSolid
            ? "bg-[#f7d9c6]/86 backdrop-blur-[14px] text-[#1d1a1c] border-[#1d1a1c]/10"
            : "bg-transparent text-white/92 border-transparent"
        }`}
        style={{
          paddingLeft: "clamp(20px, 9.5vw, 170px)",
          paddingRight: "clamp(20px, 9.5vw, 170px)",
        }}
      >
        <div className="w-full flex items-center justify-between gap-4">
          {/* Left: Urbanist 300 Wordmark + 1x42px Divider + Version Selector */}
          <div className="flex items-center shrink-0">
            <a
              href={resolveHref("#")}
              onClick={(e) => handleNavClick(e, resolveHref("#"), "Overview")}
              className="flex items-center group select-none"
              aria-label="Qevoras Home"
            >
              <QevorasWordmark variant="navbar" />
            </a>
          </div>

          {/* Center: Wipe-Underline Navigation Links (hidden <= 1000px) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden min-[1001px]:flex items-center gap-11"
          >
            {navLinks.map((link) => {
              const isActive = activeTab === link.label;
              return (
                <a
                  key={link.label}
                  href={link.href}
                  data-active={isActive}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  className="nav-wipe-link text-[14.5px] font-normal whitespace-nowrap transition-opacity hover:opacity-100 opacity-92"
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Flashlight Toggle, Offline Globe, & Pill Button */}
          <div className="flex items-center gap-3.5 sm:gap-4 shrink-0">
            {/* Flashlight Mode Toggle */}
            <button
              type="button"
              onClick={toggleFlashlight}
              aria-pressed={isFlashlightOn}
              aria-label={
                isFlashlightOn
                  ? "Exit flashlight mode"
                  : "Enter flashlight mode"
              }
              title={
                isFlashlightOn
                  ? "Exit Flashlight Mode (Esc)"
                  : "Explore in Flashlight Mode"
              }
              className={`hidden min-[1001px]:inline-flex items-center gap-1.5 text-[14px] font-normal transition-opacity hover:opacity-100 cursor-pointer ${
                isFlashlightOn ? "opacity-100 font-semibold" : "opacity-90"
              }`}
            >
              {isFlashlightOn ? (
                <FlashlightOff
                  className="w-4 h-4 text-[#f39419]"
                  aria-hidden="true"
                />
              ) : (
                <Flashlight className="w-4 h-4" aria-hidden="true" />
              )}
              <span>{isFlashlightOn ? "Lights On" : "Flashlight"}</span>
            </button>

            <a
              href="#privacy"
              onClick={(e) => handleNavClick(e, "#privacy", "Privacy")}
              aria-label="100% Offline Privacy"
              title="100% Offline & On-Device"
              className="hidden sm:inline-flex items-center justify-center opacity-85 hover:opacity-100 transition-opacity"
            >
              <Globe
                className="w-[18px] h-[18px] stroke-[1.5]"
                aria-hidden="true"
              />
            </a>

            {/* Signature Pill Button: 1.5px border, 9px radius, hamburger + 22px filled circle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[9px] border-[1.5px] transition-all duration-200 cursor-pointer active:scale-95 ${
                isSolid
                  ? "border-[#1d1a1c]/30 hover:border-[#1d1a1c]/60 bg-white/55"
                  : "border-white/55 hover:border-white/90 bg-white/10"
              }`}
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Menu className="w-4 h-4" aria-hidden="true" />
              )}
              <span
                className={`w-[22px] h-[22px] rounded-full inline-flex items-center justify-center ${
                  isSolid
                    ? "bg-[#1d1a1c] text-[#f7d9c6]"
                    : "bg-white/92 text-[#54404a]"
                }`}
              >
                <Smartphone className="w-3 h-3" aria-hidden="true" />
              </span>
            </button>
          </div>
        </div>

        {/* Dropdown Sheet Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-[74px] right-4 sm:right-[clamp(20px,9.5vw,170px)] w-[min(320px,calc(100vw-32px))] bg-[#fdf4ee]/96 backdrop-blur-xl rounded-[18px] p-5 border border-[#1d1a1c]/10 shadow-[0_22px_54px_rgba(84,64,74,0.22)] text-[#1d1a1c]">
            <div className="space-y-1">
              {allMobileLinks.map((link) => {
                const isActive = activeTab === link.label;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href, link.label)}
                    className={`block px-4 py-2.5 rounded-[10px] text-sm transition-colors ${
                      isActive
                        ? "bg-[#1d1a1c] text-white font-semibold"
                        : "text-[#5c5156] font-medium hover:text-[#1d1a1c] hover:bg-[#f7d9c6]/50"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>

            <div className="mt-4 pt-4 border-t border-[#1d1a1c]/10 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => {
                  toggleFlashlight();
                  setMobileMenuOpen(false);
                }}
                className="w-full py-2.5 px-4 rounded-[10px] flex items-center justify-center gap-2 text-sm font-medium bg-white border border-[#1d1a1c]/12 text-[#1d1a1c] hover:bg-[#f7d9c6]/40 transition-colors cursor-pointer"
              >
                {isFlashlightOn ? (
                  <FlashlightOff className="w-4 h-4 text-[#f39419]" />
                ) : (
                  <Flashlight className="w-4 h-4 text-[#4a0f3a]" />
                )}
                <span>
                  {isFlashlightOn ? "Exit Flashlight Mode" : "Flashlight Mode"}
                </span>
              </button>

              <a
                href="#download"
                onClick={(e) => handleNavClick(e, "#download", "Download")}
                className="w-full py-2.5 px-4 rounded-[10px] flex items-center justify-center gap-2 font-semibold text-sm bg-[#f39419] hover:bg-[#df8410] text-white shadow-sm transition-colors"
              >
                <Smartphone className="w-4 h-4" />
                <span>Download Android App</span>
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="lg:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-[80] w-[calc(100%-24px)] max-w-sm bg-white/92 backdrop-blur-xl rounded-[18px] px-3 py-2 border border-[#1d1a1c]/10 shadow-[0_12px_34px_rgba(110,60,50,0.18)] flex items-center justify-around"
      >
        {[
          { label: "Overview", short: "Home", href: "#", icon: Home },
          {
            label: "Features",
            short: "Features",
            href: "#features",
            icon: Layers,
          },
          { label: "Studio", short: "Studio", href: "#studio", icon: Compass },
          {
            label: "Templates",
            short: "Templates",
            href: "#templates",
            icon: Layers,
          },
          {
            label: "Download",
            short: "App",
            href: "#download",
            icon: Smartphone,
          },
        ].map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.label;
          return (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href, item.label)}
              className={`flex flex-col items-center justify-center rounded-[12px] transition-all ${
                active
                  ? "w-14 h-12 bg-[#1d1a1c] text-white shadow-xs"
                  : "w-12 h-12 text-[#5c5156] hover:text-[#1d1a1c]"
              }`}
              aria-label={item.short}
            >
              <Icon className="w-4 h-4" />
              <span className="text-[10px] font-medium mt-0.5">
                {item.short}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}

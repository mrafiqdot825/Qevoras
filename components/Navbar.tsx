"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { QevoraLogo } from "./QevoraLogo";
import { Icon } from "./icons";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Solutions", href: "/solutions" },
  { label: "Work", href: "/work" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openPath, setOpenPath] = useState<string | null>(null);
  const mobileOpen = openPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || mobileOpen
          ? "bg-[#080810]/85 backdrop-blur-xl border-b border-white/[0.08] py-3.5"
          : "bg-transparent border-b border-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Left: QEVORAS Brand */}
        <Link
          href="/"
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#762BFF] rounded-lg"
          aria-label="QEVORAS Technologies Home"
        >
          <QevoraLogo priority size="md" />
        </Link>

        {/* Center: Primary Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3.5 py-2 text-[14px] font-medium transition-colors rounded-lg ${
                  active
                    ? "text-white"
                    : "text-[#A5A5B5] hover:text-white hover:bg-white/[0.03]"
                }`}
              >
                {item.label}
                {active && (
                  <span className="absolute inset-x-3.5 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#762BFF] to-[#267BFF]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right: Let's Talk CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/contact"
            className="btn-primary rounded-none px-5 py-2.5 text-[14px] tracking-wide"
          >
            <span>Let&apos;s Talk</span>
            <Icon name="arrowRight" size={16} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-none border border-white/15 bg-white/[0.04] text-white transition-colors hover:border-[#762BFF]/50"
        >
          <Icon name={mobileOpen ? "close" : "menu"} size={20} />
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? "max-h-[calc(100vh-72px)] opacity-100" : "max-h-0 opacity-0 pointer-events-none"
        }`}
      >
        <div className="border-t border-white/[0.06] bg-[#080810]/98 px-6 pt-4 pb-8">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-[16px] font-medium transition-colors ${
                    active
                      ? "bg-[#762BFF]/15 text-white border border-[#762BFF]/30"
                      : "text-[#A5A5B5] hover:bg-white/[0.04] hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-gradient-to-r from-[#762BFF] to-[#267BFF]" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 pt-6 border-t border-white/[0.08]">
            <Link
              href="/contact"
              className="btn-primary w-full rounded-none px-5 py-3.5 text-[15px]"
            >
              <span>Let&apos;s Talk</span>
              <Icon name="arrowRight" size={16} />
            </Link>
            <p className="mt-4 text-center text-xs text-[#6E6E82]">
              Evolving Intelligence. Engineering the Future.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

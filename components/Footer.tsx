import React from "react";
import Link from "next/link";
import { QevoraLogo } from "./QevoraLogo";
import { Icon, IconName } from "./icons";

const FOOTER_COLUMNS = [
  {
    heading: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Our Approach", href: "/#approach" },
      { label: "Why QEVORAS", href: "/#why-qevoras" },
      { label: "Leadership", href: "/about#team" },
    ],
  },
  {
    heading: "Services",
    links: [
      { label: "Custom Software", href: "/services#custom-software" },
      { label: "AI & AI Agents", href: "/services#ai-agents" },
      { label: "Web & Mobile Apps", href: "/services#web-development" },
      { label: "SaaS & Automation", href: "/services#saas-engineering" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { label: "AI Business Solutions", href: "/solutions#ai-business" },
      { label: "Digital Transformation", href: "/solutions#digital-transformation" },
      { label: "Enterprise Software", href: "/solutions#enterprise-software" },
      { label: "SaaS Development", href: "/solutions#saas-product" },
    ],
  },
  {
    heading: "Resources",
    links: [
      { label: "Our Work", href: "/work" },
      { label: "Insights & Blog", href: "/insights" },
      { label: "JobPsych Case Study", href: "/work/jobpsych" },
      { label: "Readora AI Case Study", href: "/work/readora-ai" },
    ],
  },
  {
    heading: "Contact",
    links: [
      { label: "Start a Project", href: "/contact" },
      { label: "info@qevoras.com", href: "mailto:info@qevoras.com" },
      { label: "Global Delivery", href: "/contact" },
      { label: "Book Discovery Call", href: "/contact" },
    ],
  },
];

const SOCIALS: { label: string; icon: IconName; href: string }[] = [
  { label: "LinkedIn", icon: "linkedin", href: "https://linkedin.com" },
  { label: "GitHub", icon: "github", href: "https://github.com" },
  { label: "Instagram", icon: "instagram", href: "https://instagram.com" },
  { label: "Facebook", icon: "facebook", href: "https://facebook.com" },
  { label: "X", icon: "x", href: "https://x.com" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.08] bg-[#080810]">
      {/* Subtle top luminous divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#762BFF]/50 to-transparent"
      />

      <div className="mx-auto max-w-7xl px-6 pt-16 pb-12 lg:px-8 lg:pt-20">
        {/* Top Row: Brand & Navigation Columns */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="inline-block">
              <QevoraLogo size="lg" />
            </Link>
            <p className="max-w-xs text-[15px] leading-relaxed text-[#A5A5B5]">
              Evolving Intelligence. Engineering the Future.
            </p>
            <p className="max-w-xs text-[13px] leading-relaxed text-[#6E6E82]">
              An independent global technology company engineering intelligent AI systems, scalable
              SaaS platforms, and modern digital products.
            </p>

            {/* Business Email */}
            <div className="pt-1">
              <a
                href="mailto:info@qevoras.com"
                className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#A879FF]"
              >
                <Icon name="mail" size={16} className="text-[#762BFF]" />
                <span>info@qevoras.com</span>
              </a>
            </div>

            {/* Social Media Links */}
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIALS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-[#101020] text-[#A5A5B5] transition-all hover:border-[#762BFF]/50 hover:text-white hover:bg-[#762BFF]/10"
                >
                  <Icon name={social.icon} size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* 5 Navigation Columns */}
          <div className="lg:col-span-8 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-white/90">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("mailto:") ? (
                        <a
                          href={link.href}
                          className="text-[13.5px] text-[#A5A5B5] transition-colors hover:text-white"
                        >
                          {link.label}
                        </a>
                      ) : (
                        <Link
                          href={link.href}
                          className="text-[13.5px] text-[#A5A5B5] transition-colors hover:text-white"
                        >
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-16 flex flex-col gap-4 border-t border-white/[0.07] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-[#6E6E82]">
            &copy; 2026 QEVORAS Technologies. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6 text-[13px] text-[#6E6E82]">
            <Link href="/about#governance" className="transition-colors hover:text-[#A5A5B5]">
              Privacy Policy
            </Link>
            <Link href="/about#governance" className="transition-colors hover:text-[#A5A5B5]">
              Terms &amp; Conditions
            </Link>
            <span className="inline-flex items-center gap-2 text-[#A5A5B5]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              All Systems Operational
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

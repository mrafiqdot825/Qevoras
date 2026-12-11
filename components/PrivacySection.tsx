"use client";

import { useState } from "react";
import {
  Lock,
  EyeOff,
  ServerOff,
  CheckCircle2,
  XCircle,
  Smartphone,
  Globe,
  ShieldCheck,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
} from "lucide-react";

export function PrivacySection() {
  const [simMode, setSimMode] = useState<"qevoras" | "tracker">("qevoras");

  const securityPillars = [
    {
      title: "Zero Cloud Storage",
      desc: "All QR geometry generation occurs locally in your device's memory. We do not operate databases or cloud servers that store your payload data.",
      icon: ServerOff,
      badge: "Air-Gapped Safety",
      accentBar: "bg-[#c9d8be]",
      iconBg: "bg-[#eef4ea] text-[#1b3b2b]",
    },
    {
      title: "No Middleman Redirects",
      desc: "Online QR services wrap your URL in tracking redirects (e.g. track.ly/xyz) that expire unless you pay $30/month. Qevoras encodes your destination directly and permanently.",
      icon: Lock,
      badge: "Permanent Direct Links",
      accentBar: "bg-[#d9d4f5]",
      iconBg: "bg-[#f3f1fc] text-[#4a0f3a]",
    },
    {
      title: "Zero Telemetry & Zero Ads",
      desc: "No invasive payload trackers, no user accounts, and no scan surveillance. Sensitive Wi-Fi passwords and vCard contacts never leave your browser.",
      icon: EyeOff,
      badge: "Private By Design",
      accentBar: "bg-[#fbe9a8]",
      iconBg: "bg-[#fef9e7] text-[#3a1308]",
    },
  ];

  const comparisonRows = [
    {
      feature: "Link Hijacking & Expiration",
      qevoras: "Never expires (Direct static payload)",
      others: "Expires after 14-day trial without subscription",
    },
    {
      feature: "Cloud Database & Scan Logs",
      qevoras: "0 bytes stored · 100% on-device",
      others: "Logs IP addresses, device & scan location",
    },
    {
      feature: "Pricing & Commercial Rights",
      qevoras: "100% free forever · Full commercial rights",
      others: "$25–$60/month billed annually",
    },
    {
      feature: "Offline & Airplane Mode",
      qevoras: "Works completely offline",
      others: "Requires cloud server & account login",
    },
  ];

  return (
    <section
      id="privacy"
      className="py-16 md:py-24 relative scroll-mt-24"
      style={{
        paddingLeft: "clamp(20px, 6vw, 120px)",
        paddingRight: "clamp(20px, 6vw, 120px)",
      }}
    >
      <div className="w-full max-w-[1400px] mx-auto relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div className="space-y-1.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-widest text-[#8a7f83] uppercase">
              Uncompromised Privacy Guarantee
            </p>
            <h2
              className="font-serif font-normal text-[#1d1a1c] leading-tight"
              style={{ fontSize: "clamp(28px, 2.8vw, 42px)" }}
            >
              Your data never leaves your device.
            </h2>
          </div>
          <p className="text-sm text-[#5c5156] max-w-sm leading-relaxed">
            Unlike commercial generators that hijack your links and charge
            monthly rent, Qevoras works 100% locally and permanently.
          </p>
        </div>

        {/* Interactive Scan-Path Visualizer Card */}
        <div
          className="rounded-[26px] p-6 sm:p-8 md:p-10 text-white shadow-[0_24px_58px_rgba(74,15,58,0.2)] mb-10 relative overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, #4b3944 0%, #4a0f3a 58%, #280a20 100%)",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#f39419]/18 blur-3xl pointer-events-none"
          />

          <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/15">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f7d9c6]">
                Interactive Scan-Path Inspector
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white mt-1">
                See what happens when a customer scans your QR
              </h3>
            </div>

            {/* Interactive Mode Toggle */}
            <div className="inline-flex bg-white/12 p-1 rounded-full border border-white/20 text-xs font-semibold self-start md:self-auto">
              <button
                type="button"
                onClick={() => setSimMode("qevoras")}
                className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
                  simMode === "qevoras"
                    ? "bg-[#f39419] text-white shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Qevoras (Direct)
              </button>
              <button
                type="button"
                onClick={() => setSimMode("tracker")}
                className={`px-4 py-2 rounded-full transition-all cursor-pointer ${
                  simMode === "tracker"
                    ? "bg-[#ff4d5e] text-white shadow-sm"
                    : "text-white/80 hover:text-white"
                }`}
              >
                Subscription Sites
              </button>
            </div>
          </div>

          {/* Flow Diagram */}
          {simMode === "qevoras" ? (
            <div className="relative z-10 pt-7 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center">
                <div className="rounded-[16px] bg-white/10 border border-white/20 p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-[12px] bg-[#eef4ea] text-[#1b3b2b] flex items-center justify-center shrink-0">
                    <Smartphone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">
                      1. Visitor Scans QR
                    </div>
                    <div className="text-xs text-white/75 mt-0.5">
                      Decoded locally by native iOS / Android camera
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#4f8a5b]/30 border border-[#c9d8be]/50 text-[#eef4ea] text-xs font-semibold">
                    <span>Direct Jump</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="rounded-[16px] bg-white/14 border border-[#c9d8be]/45 p-5 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-[12px] bg-[#f39419] text-white flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-white">
                      2. Your Real Destination
                    </div>
                    <div className="text-xs font-mono text-[#fbe9a8] mt-0.5 truncate">
                      https://www.qevoras.com/
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 text-xs">
                {[
                  "0 Redirect Hops",
                  "0 Bytes Sent to Cloud",
                  "Works in Airplane Mode",
                  "Never Expires",
                ].map((pill) => (
                  <span
                    key={pill}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#eef4ea]/15 border border-[#c9d8be]/35 text-[#eef4ea] font-medium"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#c9d8be]" />
                    {pill}
                  </span>
                ))}
              </div>
            </div>
          ) : (
            <div className="relative z-10 pt-7 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                <div className="rounded-[16px] bg-white/10 border border-white/20 p-5 space-y-1.5">
                  <div className="text-xs font-mono text-white/65">STEP 01</div>
                  <div className="text-sm font-semibold text-white">
                    Visitor Scans QR
                  </div>
                  <p className="text-xs text-white/75">
                    QR actually encodes a hidden third-party shortlink, not your
                    real URL.
                  </p>
                </div>

                <div className="rounded-[16px] bg-[#ff4d5e]/18 border border-[#ff4d5e]/45 p-5 space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#ffb4bc]">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>STEP 02 · INTERCEPTED</span>
                  </div>
                  <div className="text-sm font-semibold text-white">
                    track.ly/3x9aK Server
                  </div>
                  <p className="text-xs text-white/80">
                    Logs visitor IP, device model, and checks if your $30/mo
                    subscription is active.
                  </p>
                </div>

                <div className="rounded-[16px] bg-white/8 border border-white/15 p-5 space-y-1.5">
                  <div className="text-xs font-mono text-[#ffb4bc]">STEP 03</div>
                  <div className="text-sm font-semibold text-white">
                    Paywall or Expired 404
                  </div>
                  <p className="text-xs text-white/75">
                    Cancel your plan and every printed brochure, menu, and box
                    breaks overnight.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 3 Sculpted Security Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {securityPillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative bg-white/92 backdrop-blur-md border border-[#1d1a1c]/8 rounded-[22px] p-7 flex flex-col justify-between shadow-[0_14px_36px_rgba(110,60,50,0.10)] hover:shadow-[0_20px_46px_rgba(110,60,50,0.16)] transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              >
                <div
                  className={`absolute top-0 left-0 right-0 h-1 ${pillar.accentBar}`}
                  aria-hidden="true"
                />
                <div>
                  <div className="flex items-center justify-between mb-5 pt-1">
                    <div
                      className={`w-12 h-12 rounded-[14px] ${pillar.iconBg} flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-105`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#fdf4ee] border border-[#1d1a1c]/8 text-[#5c5156]">
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="font-serif text-xl sm:text-2xl text-[#1d1a1c] mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[#5c5156] leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Side-by-Side Comparison Matrix Card */}
        <div className="bg-white/94 backdrop-blur-md rounded-[24px] border border-[#1d1a1c]/8 shadow-[0_18px_46px_rgba(110,60,50,0.12)] overflow-hidden">
          <div className="px-6 sm:px-9 py-6 border-b border-[#1d1a1c]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-serif text-2xl sm:text-3xl text-[#1d1a1c]">
              Qevoras vs. Subscription Redirect Sites
            </h3>
            <a
              href="/privacy-policy.html"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a0f3a] hover:text-[#f39419] transition-colors shrink-0"
            >
              <span>Read Privacy Policy</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-[#1d1a1c]/8 bg-[#fdf4ee]/70 text-xs uppercase tracking-wider text-[#8a7f83]">
                  <th className="py-4 px-6 sm:px-9 font-semibold">
                    Security &amp; Privacy Feature
                  </th>
                  <th className="py-4 px-6 font-semibold text-[#1b3b2b] bg-[#eef4ea]/70">
                    Qevoras (Offline)
                  </th>
                  <th className="py-4 px-6 sm:px-9 font-semibold text-[#8b2c15]">
                    Subscription Generators
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#1d1a1c]/8 text-[#1d1a1c]">
                {comparisonRows.map((row) => (
                  <tr
                    key={row.feature}
                    className="hover:bg-[#fdf4ee]/45 transition-colors"
                  >
                    <td className="py-4 px-6 sm:px-9 font-semibold text-[#1d1a1c]">
                      {row.feature}
                    </td>
                    <td className="py-4 px-6 bg-[#eef4ea]/45 text-[#1b3b2b] font-semibold">
                      <span className="inline-flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#4f8a5b] shrink-0" />
                        <span>{row.qevoras}</span>
                      </span>
                    </td>
                    <td className="py-4 px-6 sm:px-9 text-[#8b2c15]">
                      <span className="inline-flex items-center gap-2">
                        <XCircle className="w-4 h-4 text-[#c2410c] shrink-0" />
                        <span>{row.others}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

import React from "react";
import type { ProjectItem } from "@/lib/data";

interface ProjectMockupProps {
  type: ProjectItem["mockupType"];
}

export function ProjectMockup({ type }: ProjectMockupProps) {
  switch (type) {
    case "jobpsych":
      return <JobPsychMockup />;
    case "qrlab":
      return <QRLabMockup />;
    case "hisaabkitab":
      return <HisaabKitabMockup />;
    case "readora":
      return <ReadoraMockup />;
  }
}

/* 1. JobPsych — AI Career Intelligence Desktop UI */
function JobPsychMockup() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B0B16] p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-[#762BFF]/25 blur-[60px]"
      />
      {/* Browser chrome */}
      <div className="relative z-10 overflow-hidden rounded-xl border border-white/[0.1] bg-[#101020] shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0C0C18] px-3.5 py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          </div>
          <span className="rounded-md bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-[#A5A5B5]">
            app.jobpsych.ai / intelligence
          </span>
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>

        {/* App Dashboard Grid */}
        <div className="grid grid-cols-12 gap-3 p-4">
          {/* Role Match Ring Card */}
          <div className="col-span-5 rounded-xl border border-white/[0.07] bg-[#0B0B16] p-3.5 flex flex-col items-center justify-center text-center">
            <div className="relative flex h-20 w-20 items-center justify-center">
              <svg viewBox="0 0 80 80" className="h-20 w-20 -rotate-90">
                <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.08)" strokeWidth="6" fill="none" />
                <circle
                  cx="40"
                  cy="40"
                  r="32"
                  stroke="url(#jp-ring)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="201"
                  strokeDashoffset="14"
                  fill="none"
                />
                <defs>
                  <linearGradient id="jp-ring" x1="0" y1="0" x2="80" y2="80">
                    <stop stopColor="#762BFF" />
                    <stop offset="1" stopColor="#267BFF" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute font-display text-lg font-bold text-white">94%</span>
            </div>
            <p className="mt-2 text-[11px] font-medium text-white">Role Match Index</p>
            <p className="text-[10px] text-[#6E6E82]">Staff AI Engineer</p>
          </div>

          {/* Skill Alignment Panel */}
          <div className="col-span-7 rounded-xl border border-white/[0.07] bg-[#0B0B16] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-wider text-[#A5A5B5]">
                Skill Graph
              </span>
              <span className="rounded bg-[#762BFF]/20 px-1.5 py-0.5 font-mono text-[9px] text-[#C8ADFF]">
                AI Verified
              </span>
            </div>
            {[
              { label: "LLM Systems", pct: "96%" },
              { label: "Distributed Arch", pct: "91%" },
              { label: "Product Strategy", pct: "87%" },
            ].map((skill) => (
              <div key={skill.label}>
                <div className="flex justify-between text-[10px] text-[#A5A5B5]">
                  <span>{skill.label}</span>
                  <span className="text-white">{skill.pct}</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#762BFF] to-[#267BFF]"
                    style={{ width: skill.pct }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Bottom AI Coach Strip */}
          <div className="col-span-12 flex items-center justify-between rounded-xl border border-[#762BFF]/25 bg-[#762BFF]/10 px-3.5 py-2.5">
            <div className="flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-[#A879FF]" />
              <span className="text-[11px] text-white">
                AI Coach: 3 high-impact portfolio gaps identified
              </span>
            </div>
            <span className="font-mono text-[10px] text-[#C8ADFF]">Launch →</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 2. QRLab — Mobile QR Studio & Analytics UI */
function QRLabMockup() {
  const qrPattern = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    0, 1, 0, 1, 1, 1, 0, 1, 0,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    0, 1, 0, 0, 1, 0, 0, 1, 0,
    1, 1, 1, 0, 1, 1, 1, 0, 1,
    1, 0, 1, 1, 0, 0, 0, 1, 0,
    1, 1, 1, 0, 1, 0, 1, 1, 1,
  ];

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0B16] p-5 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(circle at 50% 45%, rgba(38,123,255,0.45), rgba(118,43,255,0.25) 50%, transparent 72%)",
        }}
      />

      <div className="relative z-10 flex items-center gap-4">
        {/* Sleek Phone Device Frame */}
        <div className="w-[186px] rounded-[26px] border border-white/15 bg-[#101020] p-3 shadow-2xl">
          <div className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-white/15" />
          <div className="flex items-center justify-between px-1">
            <span className="font-display text-xs font-semibold text-white">QRLab</span>
            <span className="rounded-full bg-[#762BFF]/20 px-2 py-0.5 font-mono text-[9px] text-[#C8ADFF]">
              Dynamic
            </span>
          </div>

          {/* Branded QR Code Matrix */}
          <div className="mt-3 rounded-2xl border border-white/10 bg-[#080810] p-3">
            <div className="grid grid-cols-9 gap-1 aspect-square">
              {qrPattern.map((cell, i) => (
                <span
                  key={i}
                  className={`rounded-[2px] ${
                    cell
                      ? i % 5 === 0
                        ? "bg-[#267BFF]"
                        : "bg-gradient-to-br from-[#A879FF] to-[#762BFF]"
                      : "bg-transparent"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mode Pills */}
          <div className="mt-3 grid grid-cols-3 gap-1 text-center font-mono text-[9px]">
            <span className="rounded-md bg-[#762BFF] py-1 text-white">URL</span>
            <span className="rounded-md bg-white/[0.05] py-1 text-[#A5A5B5]">vCard</span>
            <span className="rounded-md bg-white/[0.05] py-1 text-[#A5A5B5]">Wi-Fi</span>
          </div>
        </div>

        {/* Floating Live Telemetry Card */}
        <div className="hidden sm:flex flex-col gap-2.5 w-[156px]">
          <div className="rounded-xl border border-white/10 bg-[#101020]/95 p-3 shadow-xl">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#A5A5B5]">
              Live Scans
            </p>
            <p className="mt-1 font-display text-xl font-bold text-white">12,480</p>
            <p className="mt-0.5 font-mono text-[10px] text-emerald-400">+28.4% this week</p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#101020]/95 p-3 shadow-xl">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#A5A5B5]">
              Vector Export
            </p>
            <p className="mt-1 text-[11px] font-medium text-white">SVG · PNG · PDF</p>
            <p className="mt-0.5 text-[10px] text-[#6E6E82]">Edge Redirect 50ms</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* 3. HisaabKitab — Personal Finance & Expense App UI */
function HisaabKitabMockup() {
  const bars = [42, 68, 54, 88, 62, 95, 74];
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#0B0B16] p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-[#267BFF]/25 blur-[60px]"
      />
      <div className="relative z-10 grid w-full max-w-[400px] grid-cols-12 gap-3">
        {/* Balance & Cashflow Card */}
        <div className="col-span-12 rounded-2xl border border-white/10 bg-gradient-to-br from-[#141428] to-[#0D0D1A] p-4 shadow-2xl">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#A5A5B5]">
                Net Balance
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-white">
                $24,860<span className="text-sm font-normal text-[#A5A5B5]">.40</span>
              </p>
            </div>
            <span className="rounded-full border border-emerald-400/25 bg-emerald-400/10 px-2.5 py-1 font-mono text-[10px] text-emerald-300">
              +14.2% Saved
            </span>
          </div>

          {/* Mini Cashflow Bar Chart */}
          <div className="mt-4 flex items-end justify-between gap-2 h-16 px-1">
            {bars.map((h, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div
                  className={`w-full rounded-t-md ${
                    i === 5
                      ? "bg-gradient-to-t from-[#762BFF] to-[#267BFF]"
                      : "bg-white/[0.1]"
                  }`}
                  style={{ height: `${h}%` }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Recent Ledger Items */}
        <div className="col-span-12 rounded-2xl border border-white/[0.08] bg-[#101020]/90 p-3.5 space-y-2.5">
          {[
            { name: "Cloud Infrastructure", cat: "Operations", amount: "-$420.00", tone: "text-white" },
            { name: "Client Retainer", cat: "Income", amount: "+$4,800.00", tone: "text-emerald-400" },
          ].map((tx) => (
            <div key={tx.name} className="flex items-center justify-between text-xs">
              <div>
                <p className="font-medium text-white">{tx.name}</p>
                <p className="text-[10px] text-[#6E6E82]">{tx.cat}</p>
              </div>
              <span className={`font-mono font-medium ${tx.tone}`}>{tx.amount}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* 4. Readora AI — Citation-Grounded Document Interaction Workspace */
function ReadoraMockup() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0B0B16] p-4 sm:p-6">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 left-1/3 h-44 w-44 rounded-full bg-[#762BFF]/25 blur-[60px]"
      />
      <div className="relative z-10 overflow-hidden rounded-xl border border-white/[0.1] bg-[#101020] shadow-2xl">
        {/* Top bar */}
        <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0C0C18] px-3.5 py-2.5">
          <span className="font-mono text-[10px] text-[#A5A5B5]">
            Readora AI · Q4_Architecture_Report.pdf
          </span>
          <span className="rounded bg-[#267BFF]/20 px-2 py-0.5 font-mono text-[9px] text-[#8EC2FF]">
            99.1% Grounded
          </span>
        </div>

        {/* Split Document + AI Synthesis Panes */}
        <div className="grid grid-cols-12 divide-x divide-white/[0.07]">
          {/* Left: Source Document Preview */}
          <div className="col-span-5 p-3.5 space-y-2 bg-[#0B0B16]">
            <p className="font-mono text-[9px] uppercase tracking-wider text-[#6E6E82]">
              Page 14 · Source
            </p>
            <div className="h-1.5 w-4/5 rounded bg-white/10" />
            <div className="h-1.5 w-full rounded bg-white/10" />
            <div className="rounded-lg border border-[#762BFF]/45 bg-[#762BFF]/15 p-2">
              <div className="h-1.5 w-full rounded bg-[#C8ADFF]/70" />
              <div className="mt-1.5 h-1.5 w-5/6 rounded bg-[#C8ADFF]/50" />
            </div>
            <div className="h-1.5 w-3/4 rounded bg-white/10" />
            <div className="h-1.5 w-5/6 rounded bg-white/10" />
          </div>

          {/* Right: AI Synthesis with Citations */}
          <div className="col-span-7 p-3.5 space-y-2.5">
            <div className="rounded-lg bg-white/[0.04] px-2.5 py-1.5 text-[10px] text-[#A5A5B5]">
              Summarize latency benchmarks &amp; SLA targets.
            </div>
            <div className="space-y-1.5 text-[11px] leading-relaxed text-white/90">
              <p>
                Hybrid retrieval reduced p95 latency to{" "}
                <span className="font-mono text-[#A879FF]">14ms</span> while maintaining{" "}
                <span className="rounded bg-[#762BFF]/25 px-1 font-mono text-[9px] text-[#D8C8FF]">
                  [p.14]
                </span>{" "}
                full citation provenance across 500+ pages.
              </p>
            </div>
            <div className="flex items-center gap-2 pt-1">
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-[#A5A5B5]">
                Source #1 Verified
              </span>
              <span className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[9px] text-[#A5A5B5]">
                420 Tokens
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

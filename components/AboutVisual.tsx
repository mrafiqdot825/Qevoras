import React from "react";

export function AboutVisual() {
  const layers = [
    {
      index: "01",
      title: "Applied Intelligence Layer",
      detail: "Autonomous Agents · Enterprise RAG · Semantic Search",
      accent: "from-[#A879FF] to-[#762BFF]",
      status: "Active Inference",
    },
    {
      index: "02",
      title: "Product & Engineering Core",
      detail: "Type-Safe APIs · Modular SaaS · Cross-Platform Apps",
      accent: "from-[#762BFF] to-[#4D5BFF]",
      status: "Zero-Downtime CI",
    },
    {
      index: "03",
      title: "Resilient Cloud Foundation",
      detail: "Multi-Region Edge · Zero-Trust Security · Telemetry",
      accent: "from-[#4D5BFF] to-[#267BFF]",
      status: "99.99% SLA",
    },
  ];

  return (
    <div className="relative rounded-3xl border border-white/[0.08] bg-[#101020]/80 p-6 sm:p-8 overflow-hidden">
      {/* Background architectural grid + radial light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-[90px]"
        style={{
          background: "radial-gradient(circle, #762BFF 0%, #267BFF 60%, transparent 75%)",
        }}
      />

      <div className="relative z-10">
        {/* Header bar */}
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-4">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#762BFF]" />
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A5A5B5]">
              QEVORAS Architecture Stack
            </span>
          </div>
          <span className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] text-[#C8ADFF]">
            v4.2 · Enterprise
          </span>
        </div>

        {/* Stacked Architectural Layers */}
        <div className="mt-6 space-y-4">
          {layers.map((layer, idx) => (
            <div key={layer.index} className="relative">
              <div className="group rounded-2xl border border-white/[0.08] bg-[#0B0B16]/90 p-5 transition-all duration-300 hover:border-[#762BFF]/40">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${layer.accent} font-mono text-xs font-semibold text-white shadow-lg`}
                    >
                      {layer.index}
                    </span>
                    <h4 className="font-display text-[16px] font-semibold text-white">
                      {layer.title}
                    </h4>
                  </div>
                  <span className="font-mono text-[11px] text-[#A5A5B5]">{layer.status}</span>
                </div>
                <p className="mt-3 pl-11 text-[13px] text-[#A5A5B5]">{layer.detail}</p>
              </div>

              {/* Vertical connector line between layers */}
              {idx < layers.length - 1 && (
                <div className="mx-auto flex h-4 w-px justify-center bg-gradient-to-b from-[#762BFF]/70 to-[#267BFF]/70" />
              )}
            </div>
          ))}
        </div>

        {/* Bottom Architectural Telemetry Strip */}
        <div className="mt-6 grid grid-cols-3 gap-3 border-t border-white/[0.08] pt-5">
          {[
            { value: "40+", label: "Systems Shipped" },
            { value: "99.9%", label: "Reliability Avg" },
            { value: "Global", label: "Partner Reach" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-3 py-2.5 text-center"
            >
              <p className="font-display text-lg font-semibold text-white">{stat.value}</p>
              <p className="mt-0.5 text-[11px] text-[#6E6E82]">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

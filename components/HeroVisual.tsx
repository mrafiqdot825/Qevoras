import React from "react";

export function HeroVisual() {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-[540px] items-center justify-center select-none">
      {/* Controlled ambient violet + electric blue lighting */}
      <div
        aria-hidden="true"
        className="animate-pulse-glow pointer-events-none absolute inset-10 rounded-full blur-[90px]"
        style={{
          background:
            "radial-gradient(circle at 42% 42%, rgba(118, 43, 255, 0.42), rgba(38, 123, 255, 0.25) 55%, transparent 75%)",
        }}
      />

      {/* Precision SVG Orbital & Neural Architecture */}
      <svg
        viewBox="0 0 520 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative z-10 h-full w-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="hero-grad-1" x1="60" y1="60" x2="460" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#A879FF" />
            <stop offset="50%" stopColor="#762BFF" />
            <stop offset="100%" stopColor="#267BFF" />
          </linearGradient>
          <linearGradient id="hero-grad-2" x1="460" y1="80" x2="80" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#267BFF" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#762BFF" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#A879FF" stopOpacity="0.1" />
          </linearGradient>
          <radialGradient id="hero-core-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#A879FF" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#762BFF" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#267BFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer Orbital Ring (Slow Clockwise) */}
        <g className="animate-orbit-slow origin-center" style={{ transformOrigin: "260px 260px" }}>
          <circle
            cx="260"
            cy="260"
            r="220"
            stroke="url(#hero-grad-1)"
            strokeOpacity="0.22"
            strokeWidth="1"
            strokeDasharray="6 10"
          />
          <circle cx="260" cy="40" r="4.5" fill="#A879FF" />
          <circle cx="260" cy="40" r="10" fill="#762BFF" fillOpacity="0.25" />
          <circle cx="450" cy="370" r="3.5" fill="#267BFF" />
          <circle cx="70" cy="370" r="3" fill="#FFFFFF" fillOpacity="0.7" />
        </g>

        {/* Middle Orbital Ring (Counter-Clockwise) */}
        <g className="animate-orbit-reverse origin-center" style={{ transformOrigin: "260px 260px" }}>
          <circle
            cx="260"
            cy="260"
            r="166"
            stroke="url(#hero-grad-2)"
            strokeOpacity="0.45"
            strokeWidth="1.2"
          />
          <circle cx="426" cy="260" r="4.5" fill="#267BFF" />
          <circle cx="426" cy="260" r="11" fill="#267BFF" fillOpacity="0.22" />
          <circle cx="142" cy="142" r="3.5" fill="#A879FF" />
        </g>

        {/* Tilted 3D Elliptical Orbits */}
        <ellipse
          cx="260"
          cy="260"
          rx="196"
          ry="74"
          transform="rotate(-28 260 260)"
          stroke="url(#hero-grad-1)"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <ellipse
          cx="260"
          cy="260"
          rx="196"
          ry="74"
          transform="rotate(28 260 260)"
          stroke="url(#hero-grad-2)"
          strokeOpacity="0.3"
          strokeWidth="1"
        />

        {/* Geometric 3D Hexagonal Neural Prism */}
        <polygon
          points="260,136 368,198 368,322 260,384 152,322 152,198"
          fill="#101020"
          fillOpacity="0.55"
          stroke="url(#hero-grad-1)"
          strokeOpacity="0.55"
          strokeWidth="1.25"
        />
        <polygon
          points="260,174 334,217 334,303 260,346 186,303 186,217"
          fill="#141428"
          fillOpacity="0.7"
          stroke="#A879FF"
          strokeOpacity="0.35"
          strokeWidth="1"
        />

        {/* Neural Lattice Interconnections */}
        <g stroke="url(#hero-grad-1)" strokeOpacity="0.5" strokeWidth="1">
          <line x1="260" y1="136" x2="260" y2="384" />
          <line x1="152" y1="198" x2="368" y2="322" />
          <line x1="368" y1="198" x2="152" y2="322" />
          <line x1="260" y1="174" x2="368" y2="198" />
          <line x1="260" y1="174" x2="152" y2="198" />
          <line x1="260" y1="346" x2="368" y2="322" />
          <line x1="260" y1="346" x2="152" y2="322" />
        </g>

        {/* Outer Vertex Nodes */}
        {[
          [260, 136],
          [368, 198],
          [368, 322],
          [260, 384],
          [152, 322],
          [152, 198],
        ].map(([cx, cy], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="7" fill="#080810" stroke="url(#hero-grad-1)" strokeWidth="1.5" />
            <circle cx={cx} cy={cy} r="2.6" fill={idx % 2 === 0 ? "#A879FF" : "#267BFF"} />
          </g>
        ))}

        {/* Central Intelligence Core */}
        <circle cx="260" cy="260" r="64" fill="url(#hero-core-glow)" />
        <circle
          cx="260"
          cy="260"
          r="34"
          fill="#0C0C1A"
          stroke="url(#hero-grad-1)"
          strokeWidth="2"
        />
        <circle
          cx="260"
          cy="260"
          r="20"
          fill="none"
          stroke="#FFFFFF"
          strokeOpacity="0.22"
          strokeWidth="1"
          strokeDasharray="3 4"
        />
        <circle cx="260" cy="260" r="9" fill="url(#hero-grad-1)" />
        <circle cx="260" cy="260" r="3.5" fill="#FFFFFF" />
      </svg>

      {/* Floating Glass Panel 1: Top Left - Neural Systems */}
      <div className="animate-float surface-glass absolute top-6 left-0 z-20 hidden sm:flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl">
        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#762BFF]/30 to-[#267BFF]/20 border border-[#762BFF]/40">
          <span className="h-2.5 w-2.5 rounded-full bg-[#A879FF] shadow-[0_0_12px_#A879FF]" />
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5B5]">
            AI Agent Core
          </p>
          <p className="mt-0.5 text-[13px] font-semibold text-white">
            99.98% <span className="font-normal text-[#A5A5B5]">Uptime</span>
          </p>
        </div>
      </div>

      {/* Floating Glass Panel 2: Right Mid - Inference Telemetry */}
      <div className="animate-float-delayed surface-glass absolute right-0 top-1/2 -translate-y-1/2 z-20 hidden sm:block w-[188px] rounded-2xl p-3.5 shadow-2xl">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#A5A5B5]">
            RAG Pipeline
          </span>
          <span className="rounded-full bg-emerald-400/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            14ms
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.07]">
            <div className="h-full w-[92%] rounded-full bg-gradient-to-r from-[#762BFF] to-[#267BFF]" />
          </div>
          <div className="flex justify-between font-mono text-[10px] text-[#6E6E82]">
            <span>Vector Recall</span>
            <span className="text-white">99.4%</span>
          </div>
        </div>
      </div>

      {/* Floating Glass Panel 3: Bottom Left - Cloud Scale */}
      <div className="animate-float surface-glass absolute bottom-6 left-4 sm:left-8 z-20 flex items-center gap-3 rounded-2xl px-4 py-3 shadow-2xl">
        <div className="flex items-end gap-1 h-6">
          <span className="w-1 h-2.5 rounded-full bg-[#762BFF]/60" />
          <span className="w-1 h-4 rounded-full bg-[#762BFF]" />
          <span className="w-1 h-3 rounded-full bg-[#4D5BFF]" />
          <span className="w-1 h-6 rounded-full bg-[#267BFF]" />
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#A5A5B5]">
            Cloud Architecture
          </p>
          <p className="mt-0.5 text-[13px] font-semibold text-white">
            Global Edge Scale
          </p>
        </div>
      </div>
    </div>
  );
}

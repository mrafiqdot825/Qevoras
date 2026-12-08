import { QrCode, Sparkles, ShieldCheck, Smartphone } from "lucide-react";

export function MetricsStrip() {
  const metrics = [
    {
      stat: "6+ Formats",
      title: "Universal Payloads",
      desc: "Native support for URLs, Wi-Fi networks, vCard contacts, emails, phone dials, and text.",
      icon: QrCode,
      pastelBg: "bg-[var(--lavender)]",
      textColor: "text-[var(--plum)]",
    },
    {
      stat: "Vector SVG",
      title: "Infinite Scalability",
      desc: "Mathematical path exports ready for Figma, Adobe Illustrator, packaging & billboards.",
      icon: Sparkles,
      pastelBg: "bg-[var(--butter)]",
      textColor: "text-[var(--ink)]",
    },
    {
      stat: "100% On-Device",
      title: "Zero Cloud & Tracking",
      desc: "Zero intermediate redirect servers, zero telemetry logs, zero registration needed.",
      icon: ShieldCheck,
      pastelBg: "bg-[var(--sage)]",
      textColor: "text-[var(--ink)]",
    },
    {
      stat: "60 FPS Fluidity",
      title: "Tactile Mobile UX",
      desc: "Hardware-accelerated animations and live tactile controls engineered with Expo.",
      icon: Smartphone,
      pastelBg: "bg-[var(--peach)]",
      textColor: "text-[var(--ink)]",
    },
  ];

  return (
    <section
      className="relative -mt-[8vh] sm:-mt-[11vh] z-20 pt-4 pb-12 md:pb-16"
      style={{
        paddingLeft: "clamp(20px, 9.5vw, 170px)",
        paddingRight: "clamp(20px, 9.5vw, 170px)",
      }}
    >
      <div className="w-full mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="group relative p-6 rounded-[18px] bg-white/88 backdrop-blur-md border border-[#1d1a1c]/8 shadow-[0_12px_30px_rgba(110,60,50,0.12)] hover:shadow-[0_18px_40px_rgba(110,60,50,0.18)] transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between overflow-hidden"
              >
                <div className={`absolute top-0 left-0 right-0 h-1 ${item.pastelBg} opacity-90 group-hover:opacity-100 transition-opacity`} />
                <div className="flex items-center justify-between mb-4 pt-1">
                  <span className="font-serif text-3xl tracking-tight tabular-nums text-[#1d1a1c]">
                    {item.stat}
                  </span>
                  <div className={`w-10 h-10 rounded-[12px] ${item.pastelBg} flex items-center justify-center shrink-0 shadow-xs transition-transform duration-300 group-hover:scale-105`}>
                    <Icon className={`w-5 h-5 ${item.textColor}`} />
                  </div>
                </div>
                <div>
                  <h3 className="text-base font-semibold text-[var(--ink)] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--ink-muted)] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import {
  Mail,
  Copy,
  Check,
  Send,
  ShieldCheck,
  Clock,
  Sparkles,
  Loader2,
  AlertCircle,
} from "lucide-react";
import { generateQRSVGString } from "../utils/qr-generator";

const CONTACT_EMAIL = "info@qevoras.com";

const TOPICS = [
  "General Inquiry",
  "Qevoras Pro & Early Access",
  "Bug Report & Feedback",
  "Partnerships & Press",
];

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const contactQrSvg = useMemo(() => {
    return generateQRSVGString({
      text: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Hello Qevoras Team")}`,
      fgColor: "#4A0F3A",
      bgColor: "#FFFFFF",
      moduleShape: "rounded",
      eyeStyle: "rounded",
      logo: "qevoras",
    });
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    setSubmitted(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          topic,
          message: message.trim(),
          website,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string };

      if (!res.ok || !data.ok) {
        setErrorMsg(
          data.error ||
            "Could not send your message. Please email info@qevoras.com directly.",
        );
        return;
      }

      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setErrorMsg(
        "Network error. Please check your connection or email info@qevoras.com directly.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Column: Direct Email Card & Scannable Mailto QR */}
      <div className="lg:col-span-5 space-y-6">
        {/* Direct Email Card */}
        <div className="bg-white/92 backdrop-blur-md rounded-[22px] p-7 border border-[#1d1a1c]/8 shadow-[0_16px_42px_rgba(110,60,50,0.12)] space-y-5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#f7ebf3] text-[#4a0f3a] text-xs font-semibold">
            <Sparkles
              className="w-3.5 h-3.5 text-[#f39419]"
              aria-hidden="true"
            />
            <span>Direct Contact</span>
          </div>

          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#1d1a1c]">
              Email us directly
            </h2>
            <p className="mt-2 text-sm text-[#5c5156] leading-relaxed">
              Questions about Qevoras, vector exports, commercial rights, or
              upcoming Pro features? Reach our team anytime.
            </p>
          </div>

          <div className="bg-[#fdf4ee] rounded-[14px] p-4 border border-[#1d1a1c]/8 flex items-center justify-between gap-3">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center gap-2.5 text-sm sm:text-base font-semibold text-[#1d1a1c] hover:text-[#f39419] transition-colors truncate"
            >
              <Mail
                className="w-4 h-4 text-[#f39419] shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">{CONTACT_EMAIL}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy info@qevoras.com"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[10px] bg-white hover:bg-[#1d1a1c] text-[#1d1a1c] hover:text-white border border-[#1d1a1c]/12 text-xs font-semibold transition-colors shrink-0 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#1b5e36]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 text-xs text-[#5c5156]">
            <div className="flex items-center gap-2 bg-[#fdf4ee]/70 rounded-[12px] p-3 border border-[#1d1a1c]/6">
              <Clock
                className="w-4 h-4 text-[#f39419] shrink-0"
                aria-hidden="true"
              />
              <span>Replies within 24h</span>
            </div>
            <div className="flex items-center gap-2 bg-[#fdf4ee]/70 rounded-[12px] p-3 border border-[#1d1a1c]/6">
              <ShieldCheck
                className="w-4 h-4 text-[#8fa67f] shrink-0"
                aria-hidden="true"
              />
              <span>Zero spam or tracking</span>
            </div>
          </div>
        </div>

        {/* Scannable Mailto QR Card */}
        <div className="bg-white/92 backdrop-blur-md rounded-[22px] p-6 border border-[#1d1a1c]/8 shadow-[0_16px_42px_rgba(110,60,50,0.12)] flex items-center gap-5">
          <div
            className="w-28 h-28 shrink-0 rounded-[14px] p-2 bg-white border border-[#1d1a1c]/10 shadow-xs"
            dangerouslySetInnerHTML={{ __html: contactQrSvg }}
          />
          <div className="space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#f39419]">
              Scan to Email
            </span>
            <h3 className="font-serif text-xl text-[#1d1a1c]">
              Instant Mobile Draft
            </h3>
            <p className="text-xs text-[#5c5156] leading-relaxed">
              Point your phone camera at this Qevoras QR code to start an email
              to <strong className="text-[#1d1a1c]">{CONTACT_EMAIL}</strong>.
            </p>
          </div>
        </div>
      </div>

      {/* Right Column: Interactive Message Composer */}
      <div className="lg:col-span-7 bg-white/94 backdrop-blur-md rounded-[22px] p-7 sm:p-9 border border-[#1d1a1c]/8 shadow-[0_18px_48px_rgba(110,60,50,0.14)]">
        <div className="mb-6">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#1d1a1c]">
            Send us a message
          </h2>
          <p className="mt-1.5 text-sm text-[#5c5156]">
            Fill out the form below to compose an email directly to{" "}
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="font-semibold text-[#4a0f3a] underline underline-offset-2 hover:text-[#f39419]"
            >
              {CONTACT_EMAIL}
            </a>
            .
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Honeypot field hidden from human visitors */}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
            aria-hidden="true"
            className="hidden"
          />

          {/* Topic Pills */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#8a7f83] mb-2">
              Topic
            </label>
            <div className="flex flex-wrap gap-2">
              {TOPICS.map((item) => {
                const active = topic === item;
                return (
                  <button
                    key={item}
                    type="button"
                    onClick={() => setTopic(item)}
                    className={`px-3.5 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                      active
                        ? "bg-[#1d1a1c] text-white shadow-xs"
                        : "bg-[#fdf4ee] text-[#5c5156] hover:bg-[#f7d9c6]/60 hover:text-[#1d1a1c] border border-[#1d1a1c]/8"
                    }`}
                  >
                    {item}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold uppercase tracking-wider text-[#8a7f83] mb-1.5"
              >
                Your Name
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Qevoras User"
                className="w-full px-4 py-3 rounded-[12px] bg-[#fdf4ee] border border-[#1d1a1c]/10 text-sm text-[#1d1a1c] placeholder:text-[#8a7f83] focus:outline-none focus:border-[#4a0f3a] focus:bg-white transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block text-xs font-semibold uppercase tracking-wider text-[#8a7f83] mb-1.5"
              >
                Your Email
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="info@qevoras.com"
                className="w-full px-4 py-3 rounded-[12px] bg-[#fdf4ee] border border-[#1d1a1c]/10 text-sm text-[#1d1a1c] placeholder:text-[#8a7f83] focus:outline-none focus:border-[#4a0f3a] focus:bg-white transition-colors"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold uppercase tracking-wider text-[#8a7f83] mb-1.5"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              rows={5}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Tell us how we can help..."
              className="w-full px-4 py-3 rounded-[12px] bg-[#fdf4ee] border border-[#1d1a1c]/10 text-sm text-[#1d1a1c] placeholder:text-[#8a7f83] focus:outline-none focus:border-[#4a0f3a] focus:bg-white transition-colors resize-y"
            />
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-start gap-2.5 rounded-[12px] bg-[#ff4d5e]/10 border border-[#ff4d5e]/30 px-4 py-3 text-xs sm:text-sm text-[#8a1222]"
            >
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#ff4d5e]" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#f39419] hover:bg-[#df8410] disabled:opacity-65 disabled:pointer-events-none text-white font-semibold text-sm shadow-[0_10px_24px_rgba(243,148,25,0.28)] transition-all active:scale-[0.98] cursor-pointer"
            >
              {submitting ? (
                <>
                  <Loader2
                    className="w-4 h-4 animate-spin"
                    aria-hidden="true"
                  />
                  <span>Sending…</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>Send Message</span>
                </>
              )}
            </button>

            {submitted && (
              <span
                role="status"
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#1b5e36]"
              >
                <Check className="w-4 h-4" />
                Message sent to {CONTACT_EMAIL}!
              </span>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Icon } from "@/components/icons";

const SERVICE_OPTIONS = [
  "Custom Software Development",
  "Artificial Intelligence & AI Agents",
  "Web Development",
  "Mobile Application Development",
  "SaaS & Product Engineering",
  "Workflow Automation",
  "Enterprise Architecture & Advisory",
];

const BUDGET_OPTIONS = [
  "$15k – $30k",
  "$30k – $75k",
  "$75k – $150k",
  "$150k+",
];

export function ContactForm() {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("service") || SERVICE_OPTIONS[0];

  const [fullName, setFullName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState(
    SERVICE_OPTIONS.includes(initialService) ? initialService : SERVICE_OPTIONS[0]
  );
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [description, setDescription] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [refId, setRefId] = useState("");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setRefId(`QEV-${randomCode}`);
    setSubmitted(true);
  }

  function handleReset() {
    setFullName("");
    setWorkEmail("");
    setCompany("");
    setDescription("");
    setSubmitted(false);
  }

  if (submitted) {
    return (
      <div className="surface-card rounded-3xl p-8 sm:p-10 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-[#762BFF]/40 bg-gradient-to-br from-[#762BFF]/25 to-[#267BFF]/20 text-white shadow-[0_0_32px_-6px_rgba(118,43,255,0.65)]">
          <Icon name="check" size={28} />
        </div>

        <span className="mt-6 inline-block rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-300">
          Inquiry Received · {refId}
        </span>

        <h2 className="mt-4 font-display text-2xl font-semibold text-white sm:text-3xl">
          Thank you, {fullName.split(" ")[0] || "Partner"}.
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#A5A5B5]">
          Your project brief for <span className="text-white font-medium">{service}</span> has been
          routed to our senior engineering architects. We will respond to{" "}
          <span className="text-white font-medium">{workEmail}</span> within 24 business hours.
        </p>

        <div className="mx-auto mt-8 max-w-md rounded-2xl border border-white/[0.07] bg-[#0B0B16]/80 p-5 text-left text-xs text-[#A5A5B5] space-y-2">
          <div className="flex justify-between">
            <span className="text-[#6E6E82]">Company</span>
            <span className="text-white">{company || "Independent"}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6E6E82]">Estimated Budget</span>
            <span className="text-white">{budget}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6E6E82]">Reference ID</span>
            <span className="font-mono text-[#C8ADFF]">{refId}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleReset}
          className="btn-secondary mt-8 rounded-none px-6 py-3 text-sm cursor-pointer"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="surface-card rounded-3xl p-7 sm:p-10 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-white">Start a Conversation</h2>
        <p className="mt-1.5 text-sm text-[#A5A5B5]">
          Tell us about your product, timeline, and technical goals.
        </p>
      </div>

      {/* Name & Email */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-[#A5A5B5]">
            Full Name <span className="text-[#A879FF]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Alex Rivera"
            className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#0B0B16] px-4 py-3 text-sm text-white placeholder-[#6E6E82] outline-none transition-colors focus:border-[#762BFF]"
          />
        </div>

        <div>
          <label htmlFor="workEmail" className="block text-xs font-medium text-[#A5A5B5]">
            Work Email <span className="text-[#A879FF]">*</span>
          </label>
          <input
            id="workEmail"
            name="workEmail"
            type="email"
            required
            value={workEmail}
            onChange={(e) => setWorkEmail(e.target.value)}
            placeholder="alex@company.com"
            className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#0B0B16] px-4 py-3 text-sm text-white placeholder-[#6E6E82] outline-none transition-colors focus:border-[#762BFF]"
          />
        </div>
      </div>

      {/* Company & Service */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="company" className="block text-xs font-medium text-[#A5A5B5]">
            Company Name
          </label>
          <input
            id="company"
            name="company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Acme Global Inc."
            className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#0B0B16] px-4 py-3 text-sm text-white placeholder-[#6E6E82] outline-none transition-colors focus:border-[#762BFF]"
          />
        </div>

        <div>
          <label htmlFor="service" className="block text-xs font-medium text-[#A5A5B5]">
            Service Selection <span className="text-[#A879FF]">*</span>
          </label>
          <select
            id="service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="mt-2 w-full rounded-xl border border-white/[0.1] bg-[#0B0B16] px-4 py-3 text-sm text-white outline-none transition-colors focus:border-[#762BFF]"
          >
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#0B0B16] text-white">
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Project Budget Selector */}
      <div>
        <span className="block text-xs font-medium text-[#A5A5B5]">Project Budget</span>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {BUDGET_OPTIONS.map((tier) => {
            const active = budget === tier;
            return (
              <button
                key={tier}
                type="button"
                onClick={() => setBudget(tier)}
                className={`rounded-none px-3 py-2.5 font-mono text-xs transition-all cursor-pointer ${
                  active
                    ? "border border-[#762BFF] bg-[#762BFF]/20 text-white shadow-[0_0_20px_-6px_rgba(118,43,255,0.6)]"
                    : "border border-white/[0.12] bg-[#0B0B16] text-[#A5A5B5] hover:border-white/25 hover:text-white"
                }`}
              >
                {tier}
              </button>
            );
          })}
        </div>
      </div>

      {/* Project Description */}
      <div>
        <label htmlFor="description" className="block text-xs font-medium text-[#A5A5B5]">
          Project Description <span className="text-[#A879FF]">*</span>
        </label>
        <textarea
          id="description"
          name="description"
          required
          rows={5}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe what you're building, key goals, target timeline, or existing systems..."
          className="mt-2 w-full resize-none rounded-xl border border-white/[0.1] bg-[#0B0B16] px-4 py-3 text-sm leading-relaxed text-white placeholder-[#6E6E82] outline-none transition-colors focus:border-[#762BFF]"
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pt-2">
        <p className="text-xs text-[#6E6E82]">
          Protected by NDA upon request. Zero spam, direct architect response.
        </p>
        <button
          type="submit"
          className="btn-primary rounded-none px-7 py-3.5 text-sm cursor-pointer"
        >
          <span>Send Project Brief</span>
          <Icon name="arrowRight" size={16} />
        </button>
      </div>
    </form>
  );
}

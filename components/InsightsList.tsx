"use client";

import React, { useState } from "react";
import Link from "next/link";
import { INSIGHTS, type InsightPost } from "@/lib/data";
import { Icon } from "@/components/icons";

const CATEGORIES: ("All" | InsightPost["category"])[] = [
  "All",
  "Artificial Intelligence",
  "Architecture",
  "Product Engineering",
  "Automation",
];

export function InsightsList() {
  const [selected, setSelected] = useState<"All" | InsightPost["category"]>("All");

  const filtered =
    selected === "All" ? INSIGHTS : INSIGHTS.filter((post) => post.category === selected);

  const featured = filtered.find((p) => p.featured) ?? filtered[0];
  const rest = filtered.filter((p) => p.slug !== featured?.slug);

  return (
    <div>
      {/* Filter Pills */}
      <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Filter insights by topic">
        {CATEGORIES.map((cat) => {
          const active = selected === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(cat)}
              className={`rounded-none px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                active
                  ? "border border-white/20 bg-gradient-to-r from-[#762BFF] to-[#267BFF] text-white shadow-[0_8px_24px_-8px_rgba(118,43,255,0.65)]"
                  : "border border-white/[0.12] bg-[#101020]/70 text-[#A5A5B5] hover:border-[#762BFF]/45 hover:text-white"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Featured Spotlight */}
      {featured && (
        <article className="surface-card mt-12 overflow-hidden rounded-3xl p-8 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-[#762BFF]/40 bg-[#762BFF]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8ADFF]">
                  {featured.category}
                </span>
                <span className="font-mono text-xs text-[#6E6E82]">
                  {featured.date} · {featured.readTime}
                </span>
              </div>

              <h2 className="mt-5 font-display text-2xl font-semibold text-white sm:text-3xl lg:text-4xl lg:leading-[1.15]">
                <Link
                  href={`/insights/${featured.slug}`}
                  className="transition-colors hover:text-[#C8ADFF]"
                >
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#A5A5B5]">
                {featured.excerpt}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.07] pt-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141428] font-display text-xs font-semibold text-white">
                    {featured.author.initials}
                  </span>
                  <div>
                    <p className="text-sm font-medium text-white">{featured.author.name}</p>
                    <p className="text-xs text-[#6E6E82]">{featured.author.role}</p>
                  </div>
                </div>
                <Link
                  href={`/insights/${featured.slug}`}
                  className="btn-secondary rounded-none px-5 py-2.5 text-sm"
                >
                  <span>Read Article</span>
                  <Icon name="arrowRight" size={15} />
                </Link>
              </div>
            </div>

            {/* Abstract Editorial Accent Card */}
            <div className="lg:col-span-4 hidden lg:flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0B0B16] p-6 h-full min-h-[240px]">
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#A879FF]">
                QEVORAS Research Brief
              </span>
              <div className="my-6 space-y-2.5">
                <div className="h-1.5 w-3/4 rounded-full bg-gradient-to-r from-[#762BFF] to-[#267BFF]" />
                <div className="h-1.5 w-full rounded-full bg-white/10" />
                <div className="h-1.5 w-5/6 rounded-full bg-white/10" />
              </div>
              <p className="font-mono text-xs text-[#6E6E82]">
                Production patterns from real client architectures.
              </p>
            </div>
          </div>
        </article>
      )}

      {/* Remaining Articles Grid */}
      {rest.length > 0 && (
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((post) => (
            <article
              key={post.slug}
              className="surface-card group flex h-full flex-col justify-between rounded-2xl p-7"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] uppercase tracking-[0.15em] text-[#A879FF]">
                    {post.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6E82]">{post.readTime}</span>
                </div>

                <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-white">
                  <Link
                    href={`/insights/${post.slug}`}
                    className="transition-colors group-hover:text-[#C8ADFF]"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-[#A5A5B5]">{post.excerpt}</p>
              </div>

              <div className="mt-7 border-t border-white/[0.06] pt-5 flex items-center justify-between">
                <span className="text-xs text-[#6E6E82]">{post.date}</span>
                <Link
                  href={`/insights/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-white transition-colors group-hover:text-[#C8ADFF]"
                >
                  <span>Read</span>
                  <Icon name="arrowRight" size={14} className="text-[#762BFF]" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, type ProjectItem } from "@/lib/data";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Icon } from "@/components/icons";

const CATEGORIES: ("All" | ProjectItem["category"])[] = [
  "All",
  "AI & ML",
  "SaaS & Web",
  "Mobile Apps",
  "FinTech",
];

export function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState<"All" | ProjectItem["category"]>("All");

  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <div>
      {/* Interactive Category Filters */}
      <div className="flex flex-wrap items-center gap-2.5" role="tablist" aria-label="Filter projects by category">
        {CATEGORIES.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveCategory(category)}
              className={`rounded-none px-4 py-2 text-sm font-medium transition-all cursor-pointer ${
                active
                  ? "border border-white/20 bg-gradient-to-r from-[#762BFF] to-[#267BFF] text-white shadow-[0_8px_24px_-8px_rgba(118,43,255,0.65)]"
                  : "border border-white/[0.12] bg-[#101020]/70 text-[#A5A5B5] hover:border-[#762BFF]/45 hover:text-white"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Project Grid */}
      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        {filtered.map((project) => (
          <article
            key={project.slug}
            className="surface-card group flex h-full flex-col overflow-hidden rounded-3xl"
          >
            {/* Mockup Preview */}
            <div className="relative h-[270px] sm:h-[300px] w-full overflow-hidden border-b border-white/[0.07]">
              <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.02]">
                <ProjectMockup type={project.mockupType} />
              </div>
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col justify-between p-7 sm:p-8">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#A879FF]">
                    {project.category}
                  </span>
                  <span className="font-mono text-[11px] text-[#6E6E82]">{project.timeline}</span>
                </div>

                <h2 className="mt-2.5 font-display text-2xl font-semibold text-white">
                  {project.title}
                </h2>
                <p className="mt-1 text-sm font-medium text-white/75">{project.tagline}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-[#A5A5B5]">
                  {project.shortDescription}
                </p>

                {/* Tech Stack */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#A5A5B5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Outcomes Preview */}
                <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-white/[0.06] bg-[#0B0B16]/80 p-3.5">
                  {project.outcomes.map((o) => (
                    <div key={o.label}>
                      <p className="font-display text-base font-bold text-white">{o.metric}</p>
                      <p className="mt-0.5 text-[10.5px] leading-snug text-[#6E6E82]">{o.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-7 border-t border-white/[0.06] pt-5 flex items-center justify-between">
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-flex items-center gap-2 text-sm font-medium text-white transition-colors hover:text-[#C8ADFF]"
                >
                  <span>View Case Study</span>
                  <Icon
                    name="arrowUpRight"
                    size={16}
                    className="text-[#762BFF] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
                <span className="text-xs text-[#6E6E82]">{project.client}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

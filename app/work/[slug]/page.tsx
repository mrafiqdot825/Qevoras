import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/data";
import { ProjectMockup } from "@/components/ProjectMockup";
import { Icon } from "@/components/icons";
import { FinalCTA } from "@/components/FinalCTA";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const projectIndex = PROJECTS.findIndex((p) => p.slug === slug);
  if (projectIndex === -1) notFound();

  const project = PROJECTS[projectIndex];
  const nextProject = PROJECTS[(projectIndex + 1) % PROJECTS.length];

  return (
    <div className="relative overflow-hidden">
      {/* Header */}
      <section className="relative pt-36 pb-14 lg:pt-44 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-35 [mask-image:radial-gradient(ellipse_at_top,black_25%,transparent_70%)]"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-2 text-sm text-[#A5A5B5] transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Portfolio</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#A879FF]">
                {project.category} · Case Study
              </span>
              <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
              <p className="mt-3 text-lg font-medium text-white/80">{project.tagline}</p>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A5A5B5]">
                {project.fullDescription}
              </p>
            </div>

            {/* Project Metadata */}
            <div className="lg:col-span-4 grid grid-cols-2 gap-4 rounded-2xl border border-white/[0.08] bg-[#101020]/70 p-5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                  Partner
                </p>
                <p className="mt-1 text-sm font-medium text-white">{project.client}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                  Delivery
                </p>
                <p className="mt-1 text-sm font-medium text-white">{project.timeline}</p>
              </div>
              <div className="col-span-2 border-t border-white/[0.06] pt-3">
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                  Technology Stack
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-[#C8ADFF]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Visual Showcase */}
      <section className="pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl border border-white/[0.1] h-[340px] sm:h-[420px]">
            <ProjectMockup type={project.mockupType} />
          </div>
        </div>
      </section>

      {/* Outcomes Strip */}
      <section className="border-y border-white/[0.07] bg-[#101020]/40 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
            {project.outcomes.map((outcome) => (
              <div key={outcome.label} className="text-center sm:text-left">
                <p className="font-display text-4xl font-bold text-gradient-accent">
                  {outcome.metric}
                </p>
                <p className="mt-1.5 text-sm text-[#A5A5B5]">{outcome.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Challenge, Solution & Architecture */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-8">
              <div className="surface-card rounded-3xl p-8">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#6E6E82]">
                  01 · The Challenge
                </span>
                <p className="mt-4 text-base leading-relaxed text-[#A5A5B5]">{project.challenge}</p>
              </div>
              <div className="surface-card rounded-3xl p-8">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A879FF]">
                  02 · The Engineered Solution
                </span>
                <p className="mt-4 text-base leading-relaxed text-white/90">{project.solution}</p>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="surface-card h-full rounded-3xl p-8">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#75B0FF]">
                  03 · Architecture &amp; Technical Highlights
                </span>
                <ul className="mt-6 space-y-4">
                  {project.architecture.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px] text-[#A5A5B5]">
                      <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#762BFF]/40 bg-[#762BFF]/15 text-[#C8ADFF]">
                        <Icon name="check" size={14} />
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-10 border-t border-white/[0.07] pt-6 flex items-center justify-between">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-[#6E6E82]">
                      Next Case Study
                    </p>
                    <p className="mt-1 font-display text-lg font-semibold text-white">
                      {nextProject.title}
                    </p>
                  </div>
                  <Link
                    href={`/work/${nextProject.slug}`}
                    className="btn-secondary rounded-none px-5 py-2.5 text-sm"
                  >
                    <span>Explore</span>
                    <Icon name="arrowRight" size={15} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}

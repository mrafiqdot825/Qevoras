import type { Metadata } from "next";
import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { INSIGHTS } from "@/lib/data";
import { FinalCTA } from "@/components/FinalCTA";

export function generateStaticParams() {
  return INSIGHTS.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = INSIGHTS.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <div className="relative overflow-hidden">
      <article className="relative pt-36 pb-16 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <Link
            href="/insights"
            className="inline-flex items-center gap-2 text-sm text-[#A5A5B5] transition-colors hover:text-white"
          >
            <span aria-hidden="true">←</span>
            <span>Back to Insights</span>
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-[#762BFF]/40 bg-[#762BFF]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#C8ADFF]">
              {post.category}
            </span>
            <span className="font-mono text-xs text-[#6E6E82]">
              {post.date} · {post.readTime}
            </span>
          </div>

          <h1 className="mt-5 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-5xl lg:leading-[1.12]">
            {post.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#A5A5B5]">{post.excerpt}</p>

          <div className="mt-8 flex items-center gap-3 border-y border-white/[0.08] py-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-[#141428] font-display text-xs font-semibold text-white">
              {post.author.initials}
            </span>
            <div>
              <p className="text-sm font-medium text-white">{post.author.name}</p>
              <p className="text-xs text-[#6E6E82]">{post.author.role} · QEVORAS Technologies</p>
            </div>
          </div>

          {/* Article Sections */}
          <div className="mt-10 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold text-white">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4">
                  {section.body.map((paragraph, idx) => (
                    <p key={idx} className="text-[16px] leading-[1.8] text-[#A5A5B5]">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>

      <FinalCTA />
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";

interface FeaturedArticle {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  badge: string;
  excerpt: string;
  tag: string;
}

const FEATURED_ARTICLES: FeaturedArticle[] = [
  {
    slug: "vacuous-success-bug-aeon",
    title: "The Vacuous Success Bug: When Empty Plans Count as Achievements",
    date: "August 2026",
    readTime: "5 min read",
    badge: "Architecture",
    excerpt:
      "A Python truth-value edge case caused every user commitment to be silently filed as a completed achievement within 400 milliseconds, permanently poisoning the proactive follow-up pipeline.",
    tag: "#invariants",
  },
  {
    slug: "sub-2b-model-benchmark-aeon",
    title: "Benchmarking Six Sub-2B Models for On-Device Structured Intent Inference",
    date: "August 2026",
    readTime: "7 min read",
    badge: "Benchmarks",
    excerpt:
      "Six GGUF models (268M–1.7B parameters) were benchmarked across four quantizations for subagent intent classification. Analysis of turn latency and parse accuracy under strict constraints.",
    tag: "#local-slm",
  },
  {
    slug: "destructive-test-database-interlock-aeon",
    title: "When pytest Truncates Your Live Database: The Destructive Test Interlock",
    date: "August 2026",
    readTime: "6 min read",
    badge: "Post-Mortem",
    excerpt:
      "A hard forensic post-mortem on test isolation. How a missing safety check allowed a teardown fixture to run against a live database, and the mechanical interlock built to prevent recurrence.",
    tag: "#audits",
  },
];

export function WritingSection() {
  return (
    <section
      id="writing"
      aria-labelledby="writing-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-200 bg-white text-neutral-900"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow and Heading in Labs theme */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            04 — Writing
          </span>

          <h2
            id="writing-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900"
          >
            Lab notes
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-neutral-600 mx-auto font-sans">
            Notes from the workbench — what I&apos;m building, what broke, and what the numbers said.
          </p>
        </div>

        {/* 3 Featured Articles Grid */}
        <div className="mx-auto grid max-w-5xl gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_ARTICLES.map((article) => (
            <article
              key={article.slug}
              className="group relative flex h-full flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-6 shadow-sm hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Meta info */}
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-neutral-500 mb-3">
                  <span>{article.date}</span>
                  <span>·</span>
                  <span>{article.readTime}</span>
                  <span className="ml-auto rounded-full border border-[#059669]/30 bg-[#059669]/10 px-2 py-0.5 text-[10px] text-[#059669] font-semibold uppercase">
                    {article.badge}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-sans text-lg font-bold text-neutral-900 group-hover:text-[#059669] transition-colors leading-snug">
                  <Link href={`/blog/${article.slug}`}>
                    <span className="absolute inset-0" aria-hidden="true" />
                    {article.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="mt-3 text-sm text-neutral-600 leading-relaxed font-sans line-clamp-3">
                  {article.excerpt}
                </p>
              </div>

              {/* Bottom tag & Read link */}
              <div className="mt-5 flex items-center justify-between border-t border-neutral-200 pt-4 font-mono text-xs">
                <span className="text-neutral-500">{article.tag}</span>
                <span className="text-[#059669] font-semibold flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                  Read note <span>→</span>
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Explore all in Blog CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-200 bg-neutral-100 hover:bg-neutral-200 hover:border-neutral-300 text-neutral-900 font-mono font-medium px-7 py-3 text-sm shadow-xs transition-all"
          >
            <span>Explore all 62 articles in the Blog</span>
            <span className="text-[#059669] font-bold">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

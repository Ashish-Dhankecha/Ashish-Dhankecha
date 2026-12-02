import React from "react";
import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllLabPieceSummaries, getLabMetrics } from "@/lib/lab";
import { BlogCatalog } from "@/components/blog/blog-catalog";

export const metadata: Metadata = {
  title: "Blog & Technical Writing | Ashish Dhankecha",
  description:
    "First-principles engineering notes, architectural decisions (ADRs), empirical failure post-mortems, and local SLM research authored by Ashish Dhankecha.",
  alternates: {
    canonical: `${siteConfig.url}/blog`,
  },
  openGraph: {
    title: "Blog & Technical Writing | Ashish Dhankecha",
    description:
      "First-principles engineering notes, architectural decisions (ADRs), empirical failure post-mortems, and local SLM research.",
    url: `${siteConfig.url}/blog`,
    type: "website",
    siteName: siteConfig.name,
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog & Technical Writing | Ashish Dhankecha",
    description:
      "First-principles engineering notes, architectural decisions (ADRs), empirical failure post-mortems, and local SLM research.",
    creator: "@Ashishdhankecha",
  },
};

export default function BlogPage() {
  const pieces = getAllLabPieceSummaries();
  const metrics = getLabMetrics();

  return (
    <main className="min-h-screen bg-[#faf6f0] text-neutral-900 pt-24 pb-20 md:pt-32 md:pb-28 relative overflow-hidden font-sans">
      {/* Background Ambient Soft Emerald Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(5,150,105,0.06),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(5,150,105,0.04),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 space-y-12">
        {/* Blog Hero Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#059669] font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              ◆
            </span>
            <span className="font-mono text-xs text-neutral-600 uppercase tracking-widest font-semibold">
              TECHNICAL WRITING &amp; DISPATCHES
            </span>
            <div className="h-px flex-1 max-w-xs bg-[#e8dfd1]" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-neutral-900 font-sans tracking-tight">
            The Blog
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 font-sans leading-relaxed">
            First-principles engineering notes, formal Architectural Decision Records (ADRs),
            forensic failure post-mortems, and local SLM research. Zero marketing fluff.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-neutral-600">
            <span className="px-3 py-1 rounded-full bg-[#059669]/10 border border-[#059669]/30 text-[#059669] font-semibold">
              {pieces.length} Published Articles
            </span>
            <span>•</span>
            <span>Empirical Audits</span>
            <span>•</span>
            <span>Local SLM Runtimes</span>
            <span>•</span>
            <span>Invariant Verifiers</span>
          </div>
        </div>

        {/* Search, Filter, and Articles Catalog */}
        <BlogCatalog initialPieces={pieces} metrics={metrics} />
      </div>
    </main>
  );
}

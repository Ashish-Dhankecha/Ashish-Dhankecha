import React from "react";
import { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getAllLabPieces, getLabMetrics } from "@/lib/lab";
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
  const pieces = getAllLabPieces();
  const metrics = getLabMetrics();

  return (
    <main className="min-h-screen bg-white text-slate-900 pt-28 pb-20 md:pt-36 md:pb-28 relative overflow-hidden">
      {/* Background Ambient Soft Emerald Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(5,150,105,0.04),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(5,150,105,0.03),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 space-y-12">
        {/* Blog Hero Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="font-mono text-sm text-[#059669] font-semibold tracking-wider">
              ✦
            </span>
            <span className="font-mono text-xs text-slate-500 uppercase tracking-widest font-semibold">
              TECHNICAL WRITING &amp; DISPATCHES
            </span>
            <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-slate-200 to-transparent" />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 font-sans tracking-tight">
            The Blog
          </h1>

          <p className="text-base sm:text-lg text-slate-600 font-body leading-relaxed">
            First-principles engineering notes, formal Architectural Decision Records (ADRs),
            forensic failure post-mortems, and local SLM research. Zero marketing fluff.
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-3 text-xs font-mono text-slate-500">
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-[#059669] font-semibold">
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

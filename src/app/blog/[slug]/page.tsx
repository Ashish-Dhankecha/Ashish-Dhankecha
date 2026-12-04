import React from "react";
import { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import Link from "next/link";
import { getAllLabPieces, getLabPieceBySlug, getRelatedPieces } from "@/lib/lab";
import { siteConfig } from "@/config/site";
import { MarkdownRenderer } from "@/components/lab/markdown-renderer";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const pieces = getAllLabPieces();
  return pieces.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const piece = getLabPieceBySlug(slug);

  if (!piece) {
    return { title: "Article Not Found | Ashish Labs Blog" };
  }

  const title = `${piece.title} | Ashish Dhankecha Blog`;
  const description = piece.one_line_summary;
  const canonicalUrl = `${siteConfig.url}/blog/${piece.slug}`;

  return {
    title,
    description,
    keywords: [
      "Ashish Dhankecha",
      piece.title,
      piece.content_type,
      piece.project_slug,
      "AI Engineering",
      "Technical Post-Mortem",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      siteName: siteConfig.name,
      publishedTime: piece.date || undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@Ashishdhankecha",
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const piece = getLabPieceBySlug(slug);

  if (!piece) {
    notFound();
  }

  // Automatically 308 permanent redirect legacy slugs (e.g. *-ashi) to canonical *-aeon
  if (piece.slug !== slug) {
    permanentRedirect(`/blog/${piece.slug}`);
  }

  const { sameProject, broaderLab } = getRelatedPieces(piece, 2);
  const related = [...sameProject, ...broaderLab].slice(0, 3);

  const blogJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: piece.title,
    description: piece.one_line_summary,
    url: `${siteConfig.url}/blog/${piece.slug}`,
    datePublished: piece.date,
    author: {
      "@type": "Person",
      name: "Ashish Dhankecha",
      url: siteConfig.url,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    about: [piece.content_type, piece.project_slug],
  };

  return (
    <article className="min-h-screen bg-[#faf6f0] text-neutral-900 selection:bg-neutral-900 selection:text-white font-sans antialiased pt-28 pb-20 md:pt-36 md:pb-28 relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      {/* Background Ambient Soft Emerald Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(5,150,105,0.06),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 max-w-4xl space-y-12">
        {/* Navigation Breadcrumb */}
        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 font-mono text-xs text-neutral-600 hover:text-[#059669] transition-colors group font-medium"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            <span>Back to all blog articles</span>
          </Link>
        </div>

        {/* Article Header */}
        <header className="space-y-6 pb-8 border-b border-[#e8dfd1]">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="px-3 py-1 rounded-full bg-[#f3ede2] border border-[#e8dfd1] text-emerald-800 uppercase font-semibold">
              {piece.content_type_display}
            </span>
            <span className="text-neutral-300">•</span>
            <span className="text-neutral-500">
              {Math.max(1, Math.ceil(piece.raw_body.split(/\s+/).length / 200))} min read
            </span>
            <span className="text-neutral-300">•</span>
            <span className="text-neutral-500">{piece.date}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight leading-tight">
            {piece.title}
          </h1>

          <p className="text-base sm:text-lg text-neutral-600 font-sans leading-relaxed border-l-2 border-[#059669] pl-4 py-1">
            {piece.one_line_summary}
          </p>

          {/* Author Byline */}
          <div className="flex items-center gap-3 pt-4 font-sans text-xs">
            <div className="w-10 h-10 rounded-full bg-white border border-[#e8dfd1] flex items-center justify-center font-bold text-[#059669] font-mono shadow-xs">
              AD
            </div>
            <div>
              <p className="font-bold text-neutral-900">Ashish Dhankecha</p>
              <p className="text-neutral-500 text-[11px] font-mono">
                AI Systems Engineer &amp; Researcher · Gujarat, India
              </p>
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="prose prose-neutral prose-emerald max-w-none font-sans leading-relaxed text-neutral-700">
          <MarkdownRenderer content={piece.raw_body} />
        </div>

        {/* Footer Author Box */}
        <div className="bg-white p-6 sm:p-8 rounded-2xl border border-[#e8dfd1] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-[#059669] uppercase tracking-widest font-bold">
              ABOUT THE AUTHOR
            </span>
            <h4 className="text-lg font-bold text-neutral-900 font-sans">
              Ashish Dhankecha
            </h4>
            <p className="text-xs text-neutral-600 font-sans max-w-lg leading-relaxed">
              Computer Engineering student at SSASIT, Surat. Building cognitive operating systems,
              multi-agent swarms, and sovereign local-first AI software from first principles.
            </p>
          </div>
          <Link
            href="/#contact"
            className="px-5 py-2.5 rounded-full bg-neutral-900 text-white font-semibold text-xs hover:bg-neutral-800 transition-all shrink-0 shadow-xs"
          >
            Get In Touch →
          </Link>
        </div>

        {/* Related Articles */}
        {related.length > 0 && (
          <div className="space-y-6 pt-6 border-t border-[#e8dfd1]">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs text-[#059669] uppercase tracking-wider font-semibold">
                RELATED ARTICLES
              </span>
              <Link
                href="/blog"
                className="font-mono text-xs text-neutral-600 hover:text-[#059669] transition-colors font-medium"
              >
                View All Articles →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/blog/${rel.slug}`}
                  className="bg-white p-5 rounded-xl border border-[#e8dfd1] hover:border-[#059669] hover:bg-[#faf6f0] transition-all group block shadow-xs"
                >
                  <span className="font-mono text-[10px] text-emerald-800 block mb-1 font-medium">
                    {rel.content_type_display} · {rel.reading_time_minutes || 3} min read
                  </span>
                  <h5 className="text-sm font-bold text-neutral-900 group-hover:text-[#059669] transition-colors leading-snug">
                    {rel.title}
                  </h5>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

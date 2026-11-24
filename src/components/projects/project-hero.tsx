import React from "react";
import Link from "next/link";
import { ProjectCaseStudy } from "@/types/project-case-study";

interface ProjectHeroProps {
  project: ProjectCaseStudy;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const isFlagship = project.isFlagship;

  return (
    <section className="relative pt-24 pb-14 md:pt-32 md:pb-20 border-b border-neutral-200 overflow-hidden bg-white text-neutral-900 font-sans">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(5,150,105,0.06)_0%,transparent_70%)] blur-3xl opacity-70"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        {/* Top Breadcrumb & Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Link
              href="/labs#projects"
              className="text-[#059669] hover:text-[#047857] hover:underline flex items-center gap-1 transition-colors font-semibold"
            >
              ← ALL SYSTEMS (LABS)
            </Link>
            <span className="text-neutral-300">/</span>
            <span className="text-neutral-500 uppercase tracking-wider font-medium">
              CASE STUDY // {project.slug}
            </span>
          </div>

          <div className="flex items-center gap-2 font-mono text-[11px]">
            {isFlagship && (
              <span className="text-[#059669] bg-[#059669]/10 border border-[#059669]/30 px-3 py-1 rounded-full flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                FLAGSHIP COGNITIVE SYSTEM
              </span>
            )}
            <span className="text-neutral-600 border border-neutral-200 bg-neutral-100 px-3 py-1 rounded-full font-medium">
              {project.statusLabel}
            </span>
          </div>
        </div>

        {/* Title, Subtitle & Timeline */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-neutral-900 font-sans tracking-tight break-words max-w-full">
              {project.title}
            </h1>
            <span className="font-mono text-xs sm:text-sm text-[#059669] px-2.5 py-0.5 rounded-md bg-[#059669]/10 border border-[#059669]/30 font-medium">
              {project.startDate} — {project.endDate}
            </span>
          </div>

          <p className="text-lg sm:text-2xl text-neutral-800 font-sans font-medium leading-snug">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-neutral-600 font-sans leading-relaxed max-w-3xl pt-2">
            {project.summary}
          </p>
        </div>

        {/* External & Research Links */}
        <div className="flex flex-wrap items-center gap-3 pt-8 mt-8 border-t border-neutral-200">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith("http") ? "_blank" : undefined}
              rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 hover:border-neutral-300 text-neutral-700 hover:text-neutral-900 transition-all shadow-xs font-medium"
            >
              <span>[{link.label.toUpperCase()}]</span>
              <span className="text-[#059669]">↗</span>
            </a>
          ))}
          {project.snapshot.verificationRatio && (
            <span className="ml-auto font-mono text-xs text-neutral-600 hidden sm:inline-flex items-center gap-2 bg-neutral-100 border border-neutral-200 px-3 py-1 rounded-full font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
              Invariant Audit:{" "}
              <strong className="text-[#059669] font-semibold">
                {project.snapshot.verificationRatio}
              </strong>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

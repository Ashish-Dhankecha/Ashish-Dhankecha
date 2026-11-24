import React from "react";
import Link from "next/link";
import { ProjectCaseStudy } from "@/types/project-case-study";

interface ProjectHeroProps {
  project: ProjectCaseStudy;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const isFlagship = project.isFlagship;

  return (
    <section className="relative pt-24 pb-14 md:pt-32 md:pb-20 border-b border-neutral-800 overflow-hidden bg-black text-white font-sans">
      {/* Ambient background glow */}
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[radial-gradient(ellipse_at_top,rgba(5,150,105,0.08)_0%,transparent_70%)] blur-3xl opacity-70"
        aria-hidden="true"
      />

      <div className="section-container relative z-10">
        {/* Top Breadcrumb & Status */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-2 text-xs font-mono">
            <Link
              href="/labs#projects"
              className="text-[#059669] hover:text-[#10b981] hover:underline flex items-center gap-1 transition-colors font-semibold"
            >
              ← ALL SYSTEMS (LABS)
            </Link>
            <span className="text-neutral-700">/</span>
            <span className="text-neutral-400 uppercase tracking-wider">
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
            <span className="text-neutral-400 border border-neutral-800 bg-neutral-900 px-3 py-1 rounded-full">
              {project.statusLabel}
            </span>
          </div>
        </div>

        {/* Title, Subtitle & Timeline */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white font-sans tracking-tight break-words max-w-full">
              {project.title}
            </h1>
            <span className="font-mono text-xs sm:text-sm text-[#059669] px-2.5 py-0.5 rounded-md bg-[#059669]/10 border border-[#059669]/30 font-medium">
              {project.startDate} — {project.endDate}
            </span>
          </div>

          <p className="text-lg sm:text-2xl text-neutral-200 font-sans font-medium leading-snug">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-neutral-300 font-sans leading-relaxed max-w-3xl pt-2">
            {project.summary}
          </p>
        </div>

        {/* External & Research Links */}
        <div className="flex flex-wrap items-center gap-3 pt-8 mt-8 border-t border-neutral-800">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith("http") ? "_blank" : undefined}
              rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white transition-all shadow-xs"
            >
              <span>[{link.label.toUpperCase()}]</span>
              <span className="text-[#059669]">↗</span>
            </a>
          ))}
          {project.snapshot.verificationRatio && (
            <span className="ml-auto font-mono text-xs text-neutral-400 hidden sm:inline-flex items-center gap-2 bg-neutral-900 border border-neutral-800 px-3 py-1 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
              Invariant Audit:{" "}
              <strong className="text-[#059669] font-medium">
                {project.snapshot.verificationRatio}
              </strong>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}

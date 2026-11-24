import React from "react";
import Link from "next/link";
import { ProjectCaseStudy } from "@/types/project-case-study";

interface ProjectHeroProps {
  project: ProjectCaseStudy;
}

export function ProjectHero({ project }: ProjectHeroProps) {
  const isFlagship = project.isFlagship;

  return (
    <section className="relative pt-28 pb-14 md:pt-36 md:pb-20 border-b border-slate-200 overflow-hidden bg-white text-slate-900">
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
              href="/projects"
              className="text-[#059669] hover:text-[#047857] hover:underline flex items-center gap-1 transition-colors font-semibold"
            >
              ← ALL SYSTEMS
            </Link>
            <span className="text-slate-300">/</span>
            <span className="text-slate-500 uppercase tracking-wider">
              CASE STUDY // {project.slug}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {isFlagship && (
              <span className="font-mono text-[11px] text-[#059669] bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full shadow-xs flex items-center gap-1.5 font-semibold">
                <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                FLAGSHIP COGNITIVE SYSTEM
              </span>
            )}
            <span className="font-mono text-[11px] text-slate-600 border border-slate-200 bg-slate-50 px-3 py-1 rounded-full">
              {project.statusLabel}
            </span>
          </div>
        </div>

        {/* Title, Subtitle & Timeline */}
        <div className="space-y-4 max-w-4xl">
          <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
            <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-900 font-sans tracking-tight break-words max-w-full">
              {project.title}
            </h1>
            <span className="font-mono text-xs sm:text-sm text-[#059669] px-2.5 py-0.5 rounded-md bg-emerald-50 border border-emerald-200 font-medium">
              {project.startDate} — {project.endDate}
            </span>
          </div>

          <p className="text-lg sm:text-2xl text-slate-700 font-sans font-medium leading-snug">
            {project.subtitle}
          </p>

          <p className="text-base sm:text-lg text-slate-600 font-sans leading-relaxed max-w-3xl pt-2">
            {project.summary}
          </p>
        </div>

        {/* External & Research Links */}
        <div className="flex flex-wrap items-center gap-3 pt-8 mt-8 border-t border-slate-200">
          {project.links.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target={link.url.startsWith("http") ? "_blank" : undefined}
              rel={link.url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-2 font-mono text-xs px-4 py-2 rounded-full bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-200 text-slate-700 hover:text-[#059669] transition-all shadow-xs"
            >
              <span>[{link.label.toUpperCase()}]</span>
              <span className="text-[#059669]">↗</span>
            </a>
          ))}
          {project.snapshot.verificationRatio && (
            <span className="ml-auto font-mono text-xs text-slate-500 hidden sm:inline-flex items-center gap-2 bg-slate-50 border border-slate-200 px-3 py-1 rounded-full">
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

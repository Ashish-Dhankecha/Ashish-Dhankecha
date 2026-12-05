"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Layers, Lock } from "lucide-react";
import { PROJECTS, PortfolioProject } from "@/data/portfolio";
import { LivePreviewFrame } from "@/components/portfolio/live-preview-frame";
import { ProjectModal } from "@/components/portfolio/project-modal";

function ProjectCardOverlay({
  project,
  onInspect,
}: {
  project: PortfolioProject;
  onInspect: () => void;
}) {
  if (!project.liveUrl) {
    return (
      <button
        type="button"
        onClick={onInspect}
        aria-label={`Inspect ${project.title} architecture`}
        className="absolute inset-0 z-10 rounded-3xl"
      />
    );
  }
  if (project.liveUrl.startsWith("/")) {
    return (
      <Link
        href={project.liveUrl}
        aria-label={`Open ${project.title} case study`}
        className="absolute inset-0 z-10 rounded-3xl"
      />
    );
  }
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} live site`}
      className="absolute inset-0 z-10 rounded-3xl"
    />
  );
}

function ProjectPrimaryCta({
  project,
  className,
  mobile = false,
}: {
  project: PortfolioProject;
  className: string;
  mobile?: boolean;
}) {
  if (!project.liveUrl) return null;
  if (project.liveUrl.startsWith("/")) {
    return (
      <Link href={project.liveUrl} className={className}>
        <span>{mobile ? "Details" : "Case Study"}</span>
        <ArrowUpRight className={mobile ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
      </Link>
    );
  }
  return (
    <a
      href={project.liveUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      <span>{mobile ? "Live" : "Live Site"}</span>
      <ArrowUpRight className={mobile ? "h-3 w-3" : "h-3.5 w-3.5"} aria-hidden="true" />
    </a>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] =
    useState<PortfolioProject | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div>
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
          - Selected Work
        </p>
        <h2
          id="work-heading"
          className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
        >
          Shipped systems &amp; production builds
        </h2>
      </div>

      {/* Desktop & Tablet (md+): Balanced 2-up + Full-Width Horizontal Split */}
      <div className="mt-10 hidden md:grid md:grid-cols-12 md:gap-6">
        {PROJECTS.map((project, index) => {
          const isHorizontalCard = index === 2;

          if (isHorizontalCard) {
            return (
              <article
                key={project.id}
                className="group spatial-glass relative md:col-span-12 grid grid-cols-1 gap-6 rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5 lg:grid-cols-12 lg:items-center cursor-pointer"
              >
                <ProjectCardOverlay
                  project={project}
                  onInspect={() => setSelectedProject(project)}
                />

                <div className="lg:col-span-5">
                  <LivePreviewFrame project={project} />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-sans text-xl font-bold text-zinc-50 transition-colors group-hover:text-[#10b981] lg:text-2xl">
                        {project.title}
                      </h3>
                      {project.badgeLabel && (
                        <span className="clay-pill rounded-full px-3 py-1 font-mono text-[11px] font-medium text-zinc-200">
                          {project.badgeLabel}
                        </span>
                      )}
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {project.highlights.slice(0, 3).map((highlight) => (
                        <li
                          key={highlight}
                          className="neu-inset flex items-start gap-2 rounded-xl px-3 py-2 text-xs text-zinc-200"
                        >
                          <span className="font-mono font-semibold text-[#10b981] shrink-0">
                            -&gt;
                          </span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-5 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.stack.map((tech) => (
                        <span
                          key={tech}
                          className="clay-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="clay-pill relative z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100"
                      >
                        <Layers
                          className="h-3.5 w-3.5 text-[#10b981]"
                          aria-hidden="true"
                        />
                        <span>Architecture</span>
                      </button>

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="clay-pill relative z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-300 hover:text-zinc-50"
                        >
                          <span>Source</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="neu-inset relative z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-500">
                          <Lock className="h-3 w-3" aria-hidden="true" />
                          <span>Private</span>
                        </span>
                      )}

                      <ProjectPrimaryCta
                        project={project}
                        className="clay-pill-accent relative z-20 ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium text-white"
                      />
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={project.id}
              className="group spatial-glass relative md:col-span-6 flex flex-col justify-between rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <ProjectCardOverlay
                project={project}
                onInspect={() => setSelectedProject(project)}
              />

              <div>
                <LivePreviewFrame project={project} />

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-sans text-xl font-bold text-zinc-50 transition-colors group-hover:text-[#10b981] lg:text-2xl">
                    {project.title}
                  </h3>
                  {project.badgeLabel && (
                    <span className="clay-pill rounded-full px-3 py-1 font-mono text-[11px] font-medium text-zinc-200">
                      {project.badgeLabel}
                    </span>
                  )}
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">
                  {project.summary}
                </p>

                <ul className="mt-4 space-y-1.5">
                  {project.highlights.slice(0, 3).map((highlight) => (
                    <li
                      key={highlight}
                      className="neu-inset flex items-start gap-2 rounded-xl px-3 py-2 text-xs text-zinc-200"
                    >
                      <span className="font-mono font-semibold text-[#10b981] shrink-0">
                        -&gt;
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="clay-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="clay-pill relative z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs font-medium text-zinc-100"
                  >
                    <Layers
                      className="h-3.5 w-3.5 text-[#10b981]"
                      aria-hidden="true"
                    />
                    <span>Architecture</span>
                  </button>

                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="clay-pill relative z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-300 hover:text-zinc-50"
                    >
                      <span>Source</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="neu-inset relative z-20 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-500">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Private</span>
                    </span>
                  )}

                  <ProjectPrimaryCta
                    project={project}
                    className="clay-pill-accent relative z-20 ml-auto inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium text-white"
                  />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Mobile (< md): Vertical stack of all projects */}
      <div className="mt-8 flex flex-col gap-6 md:hidden">
        {PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group spatial-glass relative flex flex-col rounded-3xl p-4 cursor-pointer"
          >
            <ProjectCardOverlay
              project={project}
              onInspect={() => setSelectedProject(project)}
            />

            <LivePreviewFrame project={project} />

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-sans text-lg font-bold text-zinc-50 transition-colors group-hover:text-[#10b981]">
                {project.title}
              </h3>
              {project.badgeLabel && (
                <span className="clay-pill rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium text-zinc-200">
                  {project.badgeLabel}
                </span>
              )}
            </div>

            <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-300">
              {project.summary}
            </p>

            <div
              className={`mt-4 grid gap-2 border-t border-white/10 pt-3.5 ${
                project.liveUrl ? "grid-cols-3" : "grid-cols-2"
              }`}
            >
              <ProjectPrimaryCta
                project={project}
                mobile
                className="clay-pill-accent relative z-20 inline-flex items-center justify-center gap-1 rounded-full px-2 py-2 font-mono text-[11px] font-medium text-white"
              />

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="clay-pill relative z-20 inline-flex items-center justify-center gap-1 rounded-full px-2 py-2 font-mono text-[11px] text-zinc-200"
                >
                  <span>Source</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span className="neu-inset relative z-20 inline-flex items-center justify-center gap-1 rounded-full px-2 py-2 font-mono text-[11px] text-zinc-500">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  <span>Private</span>
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelectedProject(project)}
                className="clay-pill relative z-20 inline-flex items-center justify-center rounded-full px-2 py-2 font-mono text-[11px] text-zinc-200"
              >
                More Details
              </button>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}

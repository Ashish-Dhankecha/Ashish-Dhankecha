"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { X, ArrowUpRight, Lock } from "lucide-react";
import { PortfolioProject } from "@/data/portfolio";

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close modal"
        onClick={onClose}
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
      />

      {/* Modal Panel */}
      <div className="spatial-glass relative z-10 max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-3xl p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            {project.badgeLabel && (
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#10b981]">
                - {project.badgeLabel}
              </span>
            )}
            <h3
              id="project-modal-title"
              className="mt-2 font-sans text-2xl font-bold text-zinc-50 sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close details modal"
            className="clay-pill inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-zinc-300 hover:text-zinc-50"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Summary & Role */}
        <div className="mt-6 space-y-4">
          <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
            {project.summary}
          </p>

          <div className="neu-inset rounded-2xl p-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Role &amp; Ownership
            </p>
            <p className="mt-1 text-sm text-zinc-100">{project.role}</p>
          </div>
        </div>

        {/* 3-Node Schematic */}
        <div className="mt-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            System Flow (Edge / Core / Ops)
          </p>
          <div className="mt-2.5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.schematic.map((node) => (
              <div
                key={node.stage}
                className="neu-inset rounded-2xl p-3.5"
              >
                <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-[#10b981]">
                  {node.stage}
                </span>
                <p className="mt-1 font-sans text-sm font-semibold text-zinc-100">
                  {node.label}
                </p>
                <p className="mt-1 text-xs text-zinc-400">{node.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Layers */}
        {project.architectureLayers.length > 0 && (
          <div className="mt-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
              Architecture Layers
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {project.architectureLayers.map((layer) => (
                <div
                  key={layer.layer}
                  className="clay-tile rounded-2xl p-3.5"
                >
                  <p className="font-mono text-xs font-semibold text-zinc-100">
                    {layer.layer}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    {layer.responsibility}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Verified Highlights */}
        <div className="mt-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Verified Highlights
          </p>
          <ul className="mt-2.5 space-y-2">
            {project.highlights.map((item) => (
              <li
                key={item}
                className="neu-inset flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-xs text-zinc-200 sm:text-sm"
              >
                <span className="font-mono font-semibold text-[#10b981] shrink-0">
                  -&gt;
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Full Stack */}
        <div className="mt-6">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
            Stack
          </p>
          <div className="mt-2 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="clay-pill rounded-full px-3 py-1 font-mono text-[11px] text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
          {project.repoUrl ? (
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-pill inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs text-zinc-200"
            >
              <span>{project.repoLabel}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <span className="neu-inset inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs text-zinc-500">
              <Lock className="h-3 w-3" aria-hidden="true" />
              <span>{project.repoLabel}</span>
            </span>
          )}

          {project.liveUrl &&
            (project.liveUrl.startsWith("/") ? (
              <Link
                href={project.liveUrl}
                onClick={onClose}
                className="clay-pill-accent inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-mono text-xs font-medium text-white"
              >
                <span>Open Case Study</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            ) : (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill-accent inline-flex items-center gap-1.5 rounded-full px-5 py-2 font-mono text-xs font-medium text-white"
              >
                <span>Live Site</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ))}
        </div>
      </div>
    </div>
  );
}

"use client";

import React from "react";
import Link from "next/link";

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 bg-white text-slate-900"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow and Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            03 — Projects
          </span>

          <h2
            id="projects-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            Things I&apos;ve built
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 mx-auto">
            Selected work across Cognitive OS, air-gapped workbenches, and sovereign runtimes — each one shipped, measured, and documented.
          </p>
        </div>

        {/* Projects Showcase Container */}
        <div className="space-y-12 sm:space-y-16">
          {/* Project 1: ÆON Cognitive OS */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xs hover:border-[#059669]/60 hover:shadow-md transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Terminal / System Telemetry View */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="w-full rounded-2xl border border-slate-800 bg-[#0c1310] p-4 sm:p-5 font-mono text-xs shadow-inner">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                      <span className="font-bold text-white text-[11px]">aeon.kernel --status</span>
                    </div>
                    <span className="text-[10px] text-[#10b981] font-bold">28 PACKAGES</span>
                  </div>
                  <div className="space-y-1.5 text-white/80">
                    <p className="text-[#10b981] font-semibold">✓ 28 packages acyclic (0 cycles)</p>
                    <p className="text-white/85">✓ llama.cpp Q4_K_M SLM loaded</p>
                    <p className="text-white/85">✓ turn latency: 5.4s (was 32.8s)</p>
                    <p className="text-white/85">✓ memory gatekeeper: 0 leaks</p>
                    <p className="text-white/50 text-[10px] pt-1">
                      [INV_01] truth boundary verified: PASS
                    </p>
                  </div>
                </div>
              </div>

              {/* Text & Architecture Details */}
              <div className="lg:col-span-7 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#059669] uppercase">
                    Flagship Monorepo
                  </span>
                  <span className="font-mono text-xs text-slate-400 font-medium">
                    28 Packages · 5.4s Latency
                  </span>
                </div>

                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900">
                  ÆON Cognitive OS
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                  A 28-package autonomous AI operating system built from first principles. Features zero-leak episodic memory management, tool sandboxes, and offline quantized SLM inference with strict AST invariant guards. Cut turn latency from 32.8s to 5.4s through systematic benchmarking.
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Python (Strict)", "llama.cpp", "uv Monorepo", "SQLite (WAL)", "Docker", "PyTorch"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 font-medium"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-5 pt-3">
                  <Link
                    href="/projects/ashi"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#059669] hover:text-[#047857] underline decoration-[#059669] decoration-1 underline-offset-4 transition-colors"
                  >
                    <span>Read Architecture Case Study</span>
                    <span>→</span>
                  </Link>

                  <a
                    href="https://github.com/Ashish-Dhankecha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-mono text-slate-400 hover:text-slate-800 transition-colors"
                  >
                    <span>GitHub</span>
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Project 2: SIH26117 Sovereign Workbench */}
          <div className="rounded-3xl border border-slate-200/90 bg-white p-6 sm:p-10 shadow-xs hover:border-[#059669]/60 hover:shadow-md transition-all duration-300">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Text & Architecture Details */}
              <div className="lg:col-span-7 order-2 lg:order-1 space-y-4">
                <div className="flex items-center gap-2">
                  <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#059669] uppercase">
                    Air-Gapped Prototype
                  </span>
                  <span className="font-mono text-xs text-slate-400 font-medium">
                    1-Day Sprint · 0 Cloud Calls
                  </span>
                </div>

                <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-slate-900">
                  SIH26117 Sovereign Workbench
                </h3>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed font-sans">
                  Confidential on-premise AI developer workbench engineered during an intensive 1-day hackathon sprint. Executes local Qwen SLMs with sandboxed Docker tools to inspect engineering compliance and operational SOPs without a single network packet leaving the premise.
                </p>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {["Docker Sandboxes", "Qwen 2.5", "Python", "PostgreSQL", "pgvector", "Air-Gapped"].map(
                    (tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs text-slate-700 font-medium"
                      >
                        {tag}
                      </span>
                    )
                  )}
                </div>

                {/* Action Links */}
                <div className="flex items-center gap-5 pt-3">
                  <Link
                    href="/projects/sih"
                    className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#059669] hover:text-[#047857] underline decoration-[#059669] decoration-1 underline-offset-4 transition-colors"
                  >
                    <span>Read Architecture Case Study</span>
                    <span>→</span>
                  </Link>

                  <a
                    href="https://github.com/Ashish-Dhankecha"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-mono text-slate-400 hover:text-slate-800 transition-colors"
                  >
                    <span>GitHub</span>
                    <span className="text-xs">↗</span>
                  </a>
                </div>
              </div>

              {/* Terminal / Mockup Preview */}
              <div className="lg:col-span-5 order-1 lg:order-2 flex justify-center">
                <div className="w-full rounded-2xl border border-slate-800 bg-[#0c1310] p-4 sm:p-5 font-mono text-xs shadow-inner">
                  <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-3">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
                      <span className="font-bold text-white text-[11px]">sih.sandbox --audit</span>
                    </div>
                    <span className="text-[10px] text-[#10b981] font-bold">AIR-GAPPED</span>
                  </div>
                  <div className="space-y-1.5 text-white/80">
                    <p className="text-[#10b981] font-semibold">[AUDIT] network_egress: 0 bytes</p>
                    <p className="text-white/85">[SOP] compliance verified: 100%</p>
                    <p className="text-white/85">[LOCAL_SLM] inference offline: OK</p>
                    <p className="text-white/85">[SANDBOX] container boundary: ACTIVE</p>
                    <p className="text-white/50 text-[10px] pt-1">
                      [STATUS] isolated run completed with zero telemetry
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Banner: Want the full story behind a build? */}
        <div className="mt-16 mx-auto max-w-5xl rounded-2xl border border-slate-200/90 bg-slate-50/80 p-8 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h3 className="font-sans text-xl sm:text-2xl font-bold text-slate-900">
              Want the full story behind a build?
            </h3>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600">
              I write up the interesting ones — architecture, dead ends, and what the evals said.
            </p>
          </div>

          <Link
            href="/projects"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-medium px-6 py-2.5 text-sm shadow-xs transition-all shrink-0"
          >
            <span>Read deep case studies</span>
            <span>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

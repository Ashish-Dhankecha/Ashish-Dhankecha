import React from "react";
import Link from "next/link";

export function BuildEvolutionGraph() {
  return (
    <section className="py-16 md:py-24 border-y border-neutral-800 bg-black text-white">
      <div className="section-container">
        <div className="flex items-center gap-2 mb-2">
          <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold">
            SYSTEM LINEAGE &amp; BUILD EVOLUTION
          </span>
        </div>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white font-sans mb-3 tracking-tight">
          Architectural Lineage: How the Systems Evolved
        </h3>
        <p className="text-sm text-neutral-400 font-sans leading-relaxed max-w-3xl mb-10">
          ÆON did not emerge in a vacuum. It represents the realization of first-principles systems engineering—where
          rigorous academic foundations crystallized into the 28-package monorepo discipline of ÆON, complemented by rapid hackathon execution.
        </p>

        {/* Desktop / Tablet Horizontal Lineage & Mobile Vertical Flow */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Main Evolutionary Spine (8 Cols) */}
          <div className="lg:col-span-8 p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-6">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block font-semibold">
              [ CORE COGNITIVE OS LINEAGE ]
            </span>

            <div className="space-y-4 relative before:absolute before:top-4 before:bottom-4 before:left-4 before:w-px before:bg-neutral-800">
              {/* Foundation: Computer Engineering */}
              <div className="flex items-start gap-3 pl-1">
                <div className="w-7 h-7 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center shrink-0 z-10 text-[10px] font-mono text-neutral-400">
                  00
                </div>
                <div className="flex-1 p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl">
                  <span className="text-[10px] font-mono text-neutral-500 block">
                    FOUNDATION · JULY 2024 — PRESENT
                  </span>
                  <h4 className="text-sm font-bold text-white font-sans mt-0.5">
                    Computer Engineering (B.E.) · SSASIT, Surat
                  </h4>
                  <p className="text-xs text-neutral-400 font-sans mt-1 leading-relaxed">
                    Operating systems, discrete mathematics, computer architecture, and distributed systems fundamentals.
                  </p>
                </div>
              </div>

              {/* Step 1: ÆON */}
              <div className="flex items-start gap-3 pl-1">
                <div className="w-7 h-7 rounded-full bg-emerald-950/60 border border-emerald-500/40 flex items-center justify-center shrink-0 z-10 text-[10px] font-mono text-emerald-400 font-bold">
                  01
                </div>
                <Link
                  href="/projects/aeon"
                  className="flex-1 p-5 bg-neutral-900 border border-neutral-800 hover:border-emerald-500/40 hover:bg-neutral-900/90 rounded-xl group transition-all block"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <span className="text-[10px] font-mono text-emerald-400 font-semibold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      JULY 2026 — PRESENT · FLAGSHIP SYSTEM
                    </span>
                    <span className="text-[10px] font-mono text-emerald-400 font-bold group-hover:translate-x-1 transition-transform">
                      FLAGSHIP CASE STUDY →
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-white font-sans group-hover:text-emerald-400 transition-colors mt-1.5">
                    ÆON — Personal Cognitive Operating System
                  </h4>
                  <p className="text-xs text-neutral-400 font-sans mt-1 leading-relaxed">
                    The active culmination: 28-package uv monorepo, local llama.cpp SLM inference (5.4s latency), append-only event ledger, empirical behavioral testing, and verified truth boundaries.
                  </p>
                </Link>
              </div>
            </div>
          </div>

          {/* Parallel Track: Hackathon Execution (4 Cols) */}
          <div className="lg:col-span-4 p-6 sm:p-8 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block font-semibold">
                  [ RAPID HACKATHON TRACK ]
                </span>
                <span className="font-mono text-[10px] text-neutral-500">
                  30 AUG 2026
                </span>
              </div>

              <h4 className="text-lg font-bold text-white font-sans">
                SIH26117 — Sovereign AI Workbench
              </h4>

              <p className="text-xs text-neutral-400 font-sans leading-relaxed">
                Demonstrated high-velocity systems engineering under extreme constraints: built an air-gapped sovereign
                workbench for industrial facilities (MRPL) in a single-day sprint with local SLMs, EvidenceGate RAG, and OOXML validation.
              </p>

              <div className="p-4 bg-neutral-900/60 border border-neutral-800 rounded-xl text-xs font-mono text-neutral-300 space-y-1.5">
                <span className="text-emerald-400 font-semibold block text-[10px]">
                  ENGINEERING CONTRAST:
                </span>
                <p className="text-[11px] font-sans italic text-neutral-400">
                  &ldquo;ÆON represents months of foundational rigor; SIH proves the ability to execute rapidly when constraints demand it.&rdquo;
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-neutral-800">
              <Link
                href="/projects/sih"
                className="w-full text-center block font-mono text-xs px-4 py-3 rounded-full bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 hover:border-emerald-500/40 text-neutral-300 hover:text-white transition-all"
              >
                [READ SIH HACKATHON CASE STUDY →]
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

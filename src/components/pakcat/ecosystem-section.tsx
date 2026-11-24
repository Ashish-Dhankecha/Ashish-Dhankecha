"use client";

import React, { useState } from "react";
import Link from "next/link";

interface ToolkitDomain {
  id: string;
  name: string;
  tagline: string;
  narrative: string;
  tools: string[];
  proofText: string;
  proofHref: string;
}

const TOOLKIT_DOMAINS: ToolkitDomain[] = [
  {
    id: "ai-cognition",
    name: "ai-cognition/",
    tagline: "Episodic memory gatekeepers and autonomous agent state machines.",
    narrative:
      "Agents without bounded memory and deterministic state transitions quickly degenerate into hallucinating loops. I design cognitive execution units with explicit episodic buffers, token budgets, and mathematical state machines that guarantee convergence or safe termination.",
    tools: [
      "llama.cpp",
      "PyTorch",
      "Structured Outputs",
      "State Machines",
      "Memory Gatekeepers",
    ],
    proofText: "ÆON Cognitive OS — episodic memory runtime",
    proofHref: "/projects/aeon",
  },
  {
    id: "systems-architecture",
    name: "systems-architecture/",
    tagline: "28-package acyclic monorepo hierarchy and AST architecture guardians.",
    narrative:
      "Software architecture is not an informal convention; it is an enforced mechanical invariant. I build dependency-enforced uv workspaces where cross-layer violations fail immediately at import time with zero runtime degradation.",
    tools: [
      "Python AST",
      "uv Workspace",
      "Acyclic Dependency Graphs",
      "Event Bus",
      "FastAPI",
    ],
    proofText: "28 Packages, One Acyclic Graph: Building a Personal AI as a Monorepo",
    proofHref: "/blog/aeon-monorepo-architecture-overview",
  },
  {
    id: "local-inference",
    name: "local-inference/",
    tagline: "Sub-2B quantized GGUF inference pipelines with zero cloud egress.",
    narrative:
      "Cloud LLMs add unpredictable network latency and billing cascades. I benchmark and deploy sub-2B and 7B quantized models with thread affinity tuning to deliver sub-6s turn latency on consumer hardware.",
    tools: [
      "llama-cpp-python",
      "Qwen 2.5",
      "GGUF Quantization",
      "CUDA / CPU Fallback",
      "Thread Affinity",
    ],
    proofText: "Sub-2B Model Benchmark on Consumer Hardware",
    proofHref: "/blog/sub-2b-model-benchmark-aeon",
  },
  {
    id: "verification-invariants",
    name: "verification-invariants/",
    tagline: "Mechanical safety interlocks, truth boundary gates, and anti-hallucination ledgers.",
    narrative:
      "Synthetic benchmarks hide catastrophic real-world failure modes. I engineer test fixtures that physically prevent database truncation and action-integrity gates that make empty plan success impossible.",
    tools: [
      "pytest Invariants",
      "Database Interlocks",
      "Action Integrity Gates",
      "LiveCodeBench",
      "SWE-bench",
    ],
    proofText: "The Vacuous Success Bug: When Empty Plans Count as Achievements",
    proofHref: "/blog/vacuous-success-bug-aeon",
  },
  {
    id: "infra-storage",
    name: "infra-storage/",
    tagline: "Transactional WAL state machines, pgvector hybrid search, and air-gapped sandboxes.",
    narrative:
      "State persistence must be resilient to power cuts and process SIGKILLs. I architect storage pipelines with SQLite WAL mode for microsecond transactions and PostgreSQL with pgvector for longitudinal semantic recall.",
    tools: [
      "PostgreSQL",
      "pgvector",
      "SQLite WAL",
      "Docker Sandboxes",
      "Linux POSIX Daemons",
    ],
    proofText: "SIH26117 Air-Gapped Industrial Workbench",
    proofHref: "/projects/sih",
  },
];

export function EcosystemSection() {
  const [activeTab, setActiveTab] = useState<string>("ai-cognition");

  const currentDomain =
    TOOLKIT_DOMAINS.find((d) => d.id === activeTab) || TOOLKIT_DOMAINS[0];

  return (
    <section
      id="skills"
      aria-labelledby="ecosystem-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-800 bg-black text-white scroll-mt-14"
    >
      <div id="toolkit" className="scroll-mt-14" />
      <div className="mx-auto max-w-6xl">
        {/* Section Header (Image 2 style) */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            02 — Skills
          </span>

          <h2
            id="ecosystem-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white"
          >
            The toolkit, live
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-neutral-400 font-sans">
            Pick a directory — each one is a domain I work in, with the tools I reach for and the proof to back it up.
          </p>
        </div>

        {/* Live Terminal Window (Matching User Image 2 in Labs Obsidian Theme) */}
        <div className="rounded-2xl border border-neutral-800 bg-neutral-950 overflow-hidden shadow-2xl">
          {/* Terminal Window Header */}
          <div className="flex items-center justify-between border-b border-neutral-800 bg-neutral-900/80 px-4 py-3">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80 inline-block" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80 inline-block" />
            </div>
            <p className="font-mono text-xs text-neutral-400 select-none">
              ashish@systems ~ /craft zsh
            </p>
            <div className="w-12" />
          </div>

          {/* Directory Tabs */}
          <div className="flex items-center gap-1.5 overflow-x-auto border-b border-neutral-800 bg-neutral-900/40 p-2 scrollbar-none font-mono text-xs">
            {TOOLKIT_DOMAINS.map((domain) => {
              const isActive = domain.id === activeTab;
              return (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setActiveTab(domain.id)}
                  className={`rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-neutral-800 text-white font-semibold border border-neutral-700"
                      : "text-neutral-400 hover:text-white hover:bg-neutral-900"
                  }`}
                >
                  <span className={isActive ? "text-[#059669]" : "text-neutral-500"}>
                    {isActive ? "•" : "▸"}
                  </span>
                  <span>{domain.name}</span>
                </button>
              );
            })}
          </div>

          {/* Terminal Content Body */}
          <div className="p-6 sm:p-8 space-y-6">
            {/* Prompt Line */}
            <p className="font-mono text-xs sm:text-sm text-neutral-400 flex items-center gap-2">
              <span className="text-[#059669] font-bold">ashish@systems ~ %</span>
              <span className="text-white font-medium">cat {currentDomain.name}</span>
            </p>

            {/* Tagline */}
            <div>
              <p className="font-mono text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                TAGLINE
              </p>
              <h3 className="mt-1 font-sans text-lg sm:text-xl font-bold text-white flex items-center gap-2">
                <span>{currentDomain.tagline}</span>
                <span className="animate-pulse text-[#059669] font-mono" aria-hidden="true">
                  ▮
                </span>
              </h3>
            </div>

            {/* Craft Narrative */}
            <div>
              <p className="font-mono text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                CRAFT NARRATIVE
              </p>
              <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-neutral-300 font-sans max-w-4xl">
                {currentDomain.narrative}
              </p>
            </div>

            {/* Core Tools & Frameworks */}
            <div>
              <p className="font-mono text-[11px] font-bold tracking-wider text-neutral-500 uppercase">
                CORE TOOLS &amp; FRAMEWORKS
              </p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {currentDomain.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-mono text-xs font-medium px-3 py-1.5 rounded-md border border-neutral-800 bg-neutral-900/90 text-neutral-200"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom Proof Line */}
            <div className="pt-4 border-t border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
              <div className="flex items-center gap-2 text-neutral-400">
                <span className="text-[#059669] font-bold">proof:</span>
                <Link
                  href={currentDomain.proofHref}
                  className="text-neutral-200 hover:text-white underline decoration-[#059669] underline-offset-4 transition-colors"
                >
                  {currentDomain.proofText} →
                </Link>
              </div>
              <span className="text-neutral-500 text-[11px]">verified in codebase</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

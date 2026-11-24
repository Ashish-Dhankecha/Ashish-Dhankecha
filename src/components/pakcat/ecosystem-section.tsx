"use client";

import React, { useState } from "react";

type CategoryKey = "all" | "models" | "systems" | "storage";

interface ToolItem {
  name: string;
  category: "models" | "systems" | "storage";
  role: string;
  icon: string;
  badge: string;
}

const TOOLS: ToolItem[] = [
  {
    name: "llama.cpp",
    category: "models",
    role: "Quantized local inference & GGUF tensor memory layout",
    icon: "🦙",
    badge: "Inference",
  },
  {
    name: "Python (Strict Typings)",
    category: "systems",
    role: "Static AST validation, type guarantees & runtime invariant enforcement",
    icon: "🐍",
    badge: "Core Language",
  },
  {
    name: "PyTorch",
    category: "models",
    role: "Embedding generation, tensor transforms & custom attention kernels",
    icon: "🔥",
    badge: "Deep Learning",
  },
  {
    name: "Docker Sandboxes",
    category: "storage",
    role: "Air-gapped container boundaries & subagent tool sandboxing",
    icon: "🐳",
    badge: "Sandboxing",
  },
  {
    name: "PostgreSQL + pgvector",
    category: "storage",
    role: "Relational transactional state & high-dimensional hybrid search",
    icon: "🐘",
    badge: "Vector Store",
  },
  {
    name: "SQLite (WAL Mode)",
    category: "storage",
    role: "Zero-latency transactional scratchpads & state-machine persistence",
    icon: "💾",
    badge: "State Storage",
  },
  {
    name: "uv & Modern Python Tooling",
    category: "systems",
    role: "Ultra-fast dependency resolution, reproducible virtual environments & build pipelines",
    icon: "⚡",
    badge: "Build System",
  },
  {
    name: "Linux (Ubuntu/Arch)",
    category: "systems",
    role: "POSIX system calls, memory isolation & low-overhead daemon supervision",
    icon: "🐧",
    badge: "Operating System",
  },
  {
    name: "Local SLMs (Qwen / Llama)",
    category: "models",
    role: "Sub-2B to 7B offline parameter reasoning with zero API lock-in",
    icon: "🧠",
    badge: "Sovereign AI",
  },
  {
    name: "Fastify / Node.js",
    category: "systems",
    role: "Microsecond event buses & asynchronous client telemetry streaming",
    icon: "🚀",
    badge: "Runtime Engine",
  },
];

export function EcosystemSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryKey>("all");

  const filteredTools =
    activeCategory === "all"
      ? TOOLS
      : TOOLS.filter((tool) => tool.category === activeCategory);

  return (
    <section
      id="skills"
      aria-labelledby="ecosystem-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-200 bg-white text-neutral-900 scroll-mt-14"
    >
      <div id="toolkit" className="scroll-mt-14" />
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            02 — Skills &amp; Stack
          </span>

          <h2
            id="ecosystem-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900"
          >
            My Everyday Toolkit
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />

          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg text-neutral-600 font-sans">
            The models, frameworks, and infrastructure behind everything I build.
          </p>

          {/* Category Filter Pills */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: "all", label: "All Technologies" },
              { id: "models", label: "Models & Inference" },
              { id: "systems", label: "Systems & Architecture" },
              { id: "storage", label: "Storage & Sandboxes" },
            ].map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id as CategoryKey)}
                  type="button"
                  className={`px-4 py-1.5 rounded-full text-xs font-mono font-semibold border transition-all cursor-pointer ${
                    isSelected
                      ? "border-[#059669] bg-[#059669] text-white shadow-xs"
                      : "border-neutral-200 bg-neutral-100 text-neutral-600 hover:text-neutral-900 hover:border-neutral-300"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tools Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTools.map((tool) => (
            <div
              key={tool.name}
              className="group relative flex flex-col justify-between rounded-2xl border border-neutral-200 bg-neutral-50 p-5 shadow-xs hover:border-[#059669]/60 hover:bg-white hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-3 mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl" role="img" aria-label={tool.name}>
                    {tool.icon}
                  </span>
                  <h3 className="font-sans font-bold text-neutral-900 text-base group-hover:text-[#059669] transition-colors">
                    {tool.name}
                  </h3>
                </div>
                <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-mono text-[10px] text-emerald-700 uppercase font-semibold">
                  {tool.badge}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                {tool.role}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

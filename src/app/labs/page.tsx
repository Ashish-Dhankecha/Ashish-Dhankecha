"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { LAB_EXPERIMENTS } from "@/data/lab-experiments";

type ExperimentCategory =
  | "all"
  | "benchmarks"
  | "chaos"
  | "cognitive"
  | "sandboxing"
  | "edge";

interface LabItem {
  id: string;
  name: string;
  desc: string;
  metric: string;
  url: string;
  badge?: string;
  tag?: string;
  repo?: string;
}

interface LabFeaturedProject {
  id: string;
  name: string;
  badge: string;
  statusTag: string;
  subtitle: string;
  desc: string;
  command: string;
  commandBadge: string;
  telemetry: { label: string; text: string; highlight?: boolean }[];
  metrics: { value: string; label: string }[];
  stack: string[];
  caseStudyUrl: string;
  dossierUrl?: string;
  dossierLabel?: string;
  githubUrl: string;
}

const LAB_FEATURED_PROJECTS: LabFeaturedProject[] = [
  {
    id: "aeon",
    name: "ÆON Cognitive OS",
    badge: "Flagship Monorepo",
    statusTag: "Active Long-Term Build",
    subtitle: "Autonomous AI Operating System & Sovereign Cognitive Runtime",
    desc: "A 28-package personal AI operating system built from first principles to think alongside one person persistently over years without context drift or vacuous task completions. Features an acyclic uv monorepo, zero-leak SQLite WAL episodic memory, and local quantized SLM inference.",
    command: "aeon.kernel --status",
    commandBadge: "28 PACKAGES",
    telemetry: [
      { label: "[MONOREPO]", text: "28 packages acyclic (0 cycles)", highlight: true },
      { label: "[INFERENCE]", text: "llama.cpp Q4_K_M · 5.4s turn latency" },
      { label: "[MEMORY]", text: "CMMU SQLite WAL · 0 token leaks" },
      { label: "[INVARIANT]", text: "181/181 passed · truth gate enforced", highlight: true },
    ],
    metrics: [
      { value: "28 Packages", label: "Acyclic Monorepo Scale" },
      { value: "5.4s Latency", label: "llama.cpp 6x Speedup" },
      { value: "181 / 181", label: "Invariants Verified" },
      { value: "Zero Token Leaks", label: "SQLite WAL Memory" },
    ],
    stack: [
      "Python 3.12",
      "llama.cpp",
      "uv Monorepo",
      "SQLite (WAL)",
      "FastAPI",
      "Docker",
    ],
    caseStudyUrl: "/labs/aeon",
    dossierUrl: "/lab/aeon",
    dossierLabel: "Lab Dossier",
    githubUrl: "https://github.com/Ashish-Dhankecha",
  },
  {
    id: "sih",
    name: "SIH26117 Sovereign Workbench",
    badge: "Air-Gapped Prototype",
    statusTag: "Smart India Hackathon · 1-Day Sprint",
    subtitle: "Confidential On-Premise Industrial AI Compliance & Real-Time SOP Validator",
    desc: "A fully air-gapped, on-premise agentic AI workbench engineered during a rapid 1-day hackathon sprint for confidential industrial environments. Combines local quantized Qwen SLM inference, an EvidenceGate RAG boundary that prevents hallucinations, and Linux unshare sandbox execution with zero network egress.",
    command: "sih.sandbox --audit",
    commandBadge: "AIR-GAPPED",
    telemetry: [
      { label: "[NETWORK]", text: "0 bytes cloud egress (100% offline)", highlight: true },
      { label: "[LOCAL_SLM]", text: "Qwen 2.5 local inference · OK" },
      { label: "[SANDBOX]", text: "Linux unshare container · ACTIVE" },
      { label: "[COMPLIANCE]", text: "100% SOP verification · zero leaks", highlight: true },
    ],
    metrics: [
      { value: "100% Offline", label: "Zero Cloud Egress" },
      { value: "1-Day Sprint", label: "137k Lines · 573 Modules" },
      { value: "EvidenceGate", label: "Anti-Hallucination RAG" },
      { value: "Linux unshare", label: "Sandbox Isolation" },
    ],
    stack: [
      "Docker Sandboxes",
      "Qwen 2.5",
      "Python 3.11",
      "Linux unshare",
      "PostgreSQL",
    ],
    caseStudyUrl: "/labs/sih",
    githubUrl: "https://github.com/Ashish-Dhankecha",
  },
];

const LABS_PRODUCTS: LabItem[] = [
  {
    id: "aeon-kernel",
    name: "aeon-kernel",
    desc: "Autonomous AI operating system & sovereign cognitive execution unit with 28 acyclic packages.",
    metric: "28 Packages · 5.4s Latency",
    url: "/labs/aeon",
    badge: "Flagship",
    repo: "Ashish-Dhankecha/aeon",
  },
  {
    id: "sih-workbench",
    name: "sih-workbench",
    desc: "Air-gapped on-premise industrial AI compliance workbench & real-time SOP validator.",
    metric: "100% Offline · 0 Cloud Egress",
    url: "/labs/sih",
    badge: "Air-Gapped",
    repo: "Ashish-Dhankecha/sih26117",
  },
  {
    id: "ast-architecture-guardian",
    name: "ast-architecture-guardian",
    desc: "Python AST static analysis engine mechanically blocking circular dependencies and layer violations.",
    metric: "100% Invariant Verified",
    url: "/blog/architecture-guardian-ast-analysis",
    badge: "Static CI",
    repo: "Ashish-Dhankecha/ast-guardian",
  },
  {
    id: "local-slm-runtime",
    name: "local-slm-runtime",
    desc: "Quantized llama.cpp GGUF inference pipeline with thread affinity tuning cutting latency from 32.8s to 5.4s.",
    metric: "6x Latency Reduction",
    url: "/blog/sub-2b-model-benchmark-aeon",
    badge: "llama.cpp",
    repo: "Ashish-Dhankecha/slm-runtime",
  },
  {
    id: "cmmu-episodic-memory",
    name: "cmmu-episodic-memory",
    desc: "Cognitive Memory Management Unit with SQLite Write-Ahead Logging and zero-leak state machines.",
    metric: "Zero Token Leaks",
    url: "/labs/aeon",
    badge: "Memory Unit",
    repo: "Ashish-Dhankecha/cmmu",
  },
  {
    id: "action-integrity-gate",
    name: "action-integrity-gate",
    desc: "Truth-boundary validator requiring empirical proof of work and eliminating empty vacuous completions.",
    metric: "Zero Vacuous Passes",
    url: "/blog/vacuous-success-bug-aeon",
    badge: "Truth Guard",
    repo: "Ashish-Dhankecha/action-integrity",
  },
];

const PAST_EXPERIMENTS: LabItem[] = [
  {
    id: "ollama-soak-runner",
    name: "ollama-soak-runner",
    desc: "High-concurrency soak tester retired after 71 of 82 runs failed due to provider connection resets and 429 signals.",
    metric: "Retired · Replaced by llama.cpp",
    url: "/blog/ollama-removal-gemini-migration-aeon",
    badge: "Post-Mortem",
  },
  {
    id: "vacuous-success-bug",
    name: "vacuous-success-bug",
    desc: "Truth-value bug where empty plans were silently filed as completed achievements in 370ms.",
    metric: "Patched · Evidence Required",
    url: "/labs/vacuous-success-bug-elimination",
    badge: "Post-Mortem",
  },
  {
    id: "destructive-database-teardown",
    name: "destructive-database-teardown",
    desc: "Live database truncation incident during pytest teardown fixture execution.",
    metric: "Interlocked · Safety Fixture",
    url: "/labs/destructive-db-teardown-interlock",
    badge: "Post-Mortem",
  },
  {
    id: "llama-cpp-cancellation-segfault",
    name: "llama-cpp-cancellation-segfault",
    desc: "Segmentation fault in llama.cpp caused by abandoned token generation during mid-stream user cancellation.",
    metric: "Resolved · Thread Handles",
    url: "/blog/segfault-llama-cpp-cancellation-aeon",
    badge: "Bug Audit",
  },
  {
    id: "rate-limit-health-misinterpretation",
    name: "rate-limit-health-misinterpretation",
    desc: "Provider 429 rate-limit responses were misinterpreted as healthy endpoints in health checks.",
    metric: "Resolved · Status Discriminated",
    url: "/blog/rate-limit-health-signal-bug-aeon",
    badge: "Bug Audit",
  },
  {
    id: "benchmark-scorer-bugs",
    name: "benchmark-scorer-bugs",
    desc: "Discovery of three methodology flaws in accuracy scoring that skewed local SLM evaluations.",
    metric: "Corrected · Ground-Truth",
    url: "/blog/benchmark-scorer-bugs-aeon",
    badge: "Audit",
  },
];

export default function LabsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ExperimentCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("ashishdhankecha256@gmail.com");
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const filteredExperiments = useMemo(() => {
    return LAB_EXPERIMENTS.filter((exp) => {
      const matchesCategory =
        selectedCategory === "all" || exp.category === selectedCategory;
      if (!matchesCategory) return false;

      if (!searchQuery.trim()) return true;
      const cleanQ = searchQuery.toLowerCase().replace(/[^a-z0-9]/g, "");
      const fullText = [
        exp.name,
        exp.metric,
        exp.target,
        exp.dataset,
        exp.hypothesis,
        exp.findings.join(" "),
        exp.categoryLabel,
        exp.status,
      ]
        .join(" ")
        .toLowerCase();
      const cleanFullText = fullText.replace(/[^a-z0-9]/g, "");
      const terms = searchQuery.toLowerCase().trim().split(/\s+/);

      return (
        fullText.includes(searchQuery.toLowerCase()) ||
        cleanFullText.includes(cleanQ) ||
        terms.every(
          (t) =>
            fullText.includes(t) ||
            cleanFullText.includes(t.replace(/[^a-z0-9]/g, ""))
        )
      );
    });
  }, [selectedCategory, searchQuery]);

  const counts = useMemo(() => {
    return {
      all: LAB_EXPERIMENTS.length,
      benchmarks: LAB_EXPERIMENTS.filter((e) => e.category === "benchmarks").length,
      chaos: LAB_EXPERIMENTS.filter((e) => e.category === "chaos").length,
      cognitive: LAB_EXPERIMENTS.filter((e) => e.category === "cognitive").length,
      sandboxing: LAB_EXPERIMENTS.filter((e) => e.category === "sandboxing").length,
      edge: LAB_EXPERIMENTS.filter((e) => e.category === "edge").length,
    };
  }, []);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-black selection:text-white font-sans antialiased">
      {/* Vercel Labs Dedicated Minimalist Top Navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Mark */}
          <div className="flex items-center gap-3">
            <Link
              href="/labs"
              className="flex items-center gap-2 group font-mono text-sm font-bold tracking-tight text-neutral-900 hover:text-neutral-600 transition-colors"
            >
              <span className="text-xs text-[#059669] font-bold" aria-hidden="true">◆</span>
              <span>Ashish Labs</span>
            </Link>
            <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] font-medium text-[#059669] uppercase tracking-wider">
              {counts.all} Experiments
            </span>
          </div>

          {/* Center Navigation Links (Anchor Jumps) */}
          <nav className="hidden md:flex items-center gap-6 font-mono text-xs text-neutral-600">
            <a href="#projects" className="text-neutral-900 hover:text-[#059669] transition-colors font-medium">
              Projects (2)
            </a>
            <a href="#experiments" className="hover:text-[#059669] transition-colors">
              Experiments ({counts.all})
            </a>
            <a href="#products" className="hover:text-neutral-900 transition-colors">
              Products
            </a>
            <a href="#classifications" className="hover:text-neutral-900 transition-colors">
              Classifications
            </a>
            <a href="#archive" className="hover:text-neutral-900 transition-colors">
              Post-Mortems
            </a>
          </nav>

          {/* Right Action Hub */}
          <div className="flex items-center gap-3 text-xs font-mono">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <span>Portfolio</span>
              <span className="text-[10px]">↗</span>
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <span>Blog</span>
              <span className="text-[10px]">↗</span>
            </Link>
            <a
              href="https://github.com/Ashish-Dhankecha"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-neutral-900 hover:border-[#059669] hover:text-[#059669] transition-all font-semibold"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </header>

      <main className="relative">
        {/* Hero Section with Massive Pixelated Wordmark */}
        <section className="relative px-4 sm:px-6 lg:px-8 pt-20 pb-16 sm:pt-28 sm:pb-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            {/* Giant Pixelated Bitmap Wordmark */}
            <div className="overflow-x-auto overflow-y-hidden py-4 scrollbar-none select-none">
              <h1 className="font-pixel-square text-4xl sm:text-7xl md:text-8xl lg:text-[120px] font-medium tracking-tight text-neutral-900 uppercase whitespace-nowrap leading-none">
                Ashish Labs
              </h1>
            </div>

            {/* Subtitle / Mission Statement */}
            <div className="mt-8 sm:mt-12 max-w-4xl">
              <p className="text-2xl sm:text-3xl md:text-4xl lg:text-[38px] font-normal tracking-tight text-neutral-800 leading-tight">
                Ashish Labs creates sovereign cognitive runtimes, empirical benchmarks, and invariant-verified architectures. Every experiment has documented proof of work, real trace lines, and zero fabricated metrics.
              </p>
            </div>

            {/* 4-Stat Empirical Summary Strip */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-neutral-200 pt-8">
              <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/80 shadow-xs">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#059669]">
                  67.8%
                </div>
                <div className="mt-1 font-mono text-xs text-neutral-800 font-semibold">
                  SWE-bench Verified (339/500)
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5">
                  Nemotron 3.5 Super MoE
                </div>
              </div>

              <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/80 shadow-xs">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#059669]">
                  0 Lost
                </div>
                <div className="mt-1 font-mono text-xs text-neutral-800 font-semibold">
                  Events in kill -9 trials
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5">
                  37,686 acked journal records
                </div>
              </div>

              <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/80 shadow-xs">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#059669]">
                  1ms
                </div>
                <div className="mt-1 font-mono text-xs text-neutral-800 font-semibold">
                  Voice barge-in latency (p99)
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5">
                  Full-duplex stream loopback
                </div>
              </div>

              <div className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/80 shadow-xs">
                <div className="font-mono text-2xl sm:text-3xl font-extrabold text-[#059669]">
                  {counts.all}
                </div>
                <div className="mt-1 font-mono text-xs text-neutral-800 font-semibold">
                  Empirical Experiments
                </div>
                <div className="text-[11px] text-neutral-500 mt-0.5">
                  Catalogued across local systems
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Projects (Sovereign Systems & Core Builds) */}
        <section id="projects" className="px-4 sm:px-6 lg:px-8 py-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            {/* Header */}
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12">
              <div>
                <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-wider text-[#059669]">
                  <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
                  <span>Sovereign Architectures // Core Builds</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-900">
                  Projects
                </h2>
                <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
                  Full-scale cognitive systems and air-gapped runtimes engineered from first principles. Each system is documented with architectural blueprints, invariant verification suites, and empirical failure post-mortems.
                </p>
              </div>

              <a
                href="#experiments"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600 hover:text-[#059669] transition-colors group font-medium"
              >
                <span>Explore Empirical Experiments ({counts.all})</span>
                <span className="text-[10px] group-hover:translate-x-0.5 transition-transform">→</span>
              </a>
            </div>

            {/* 2-Column Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {LAB_FEATURED_PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="group relative flex flex-col justify-between rounded-3xl border border-neutral-200 bg-white p-6 sm:p-8 lg:p-9 shadow-lg hover:border-neutral-300 transition-all duration-300"
                >
                  {/* Subtle top-right ambient glow */}
                  <div
                    className="pointer-events-none absolute -top-16 -right-16 w-64 h-64 bg-[radial-gradient(circle,rgba(5,150,105,0.06)_0%,transparent_70%)] blur-2xl group-hover:opacity-100 opacity-60 transition-opacity"
                    aria-hidden="true"
                  />

                  <div className="relative z-10 space-y-6">
                    {/* Top status bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3 py-0.5 font-mono text-[11px] font-semibold text-[#059669] uppercase tracking-wider">
                          {project.badge}
                        </span>
                        <span className="font-mono text-xs text-neutral-600">
                          {project.statusTag}
                        </span>
                      </div>
                      <span className="font-mono text-xs text-neutral-400">
                        {"// 0"}{project.id === "aeon" ? "1" : "2"}
                      </span>
                    </div>

                    {/* Title & Subtitle */}
                    <div>
                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900 group-hover:text-[#059669] transition-colors">
                        {project.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#059669] font-medium">
                        {project.subtitle}
                      </p>
                      <p className="mt-3 text-sm text-neutral-600 leading-relaxed font-sans">
                        {project.desc}
                      </p>
                    </div>

                    {/* System Telemetry Terminal Box - Preserved dark monospace block for readability */}
                    <div className="rounded-2xl border border-neutral-800/90 bg-[#070b09] p-4 sm:p-4.5 font-mono text-xs shadow-inner">
                      <div className="flex items-center justify-between border-b border-neutral-800/80 pb-2 mb-2.5">
                        <div className="flex items-center gap-1.5">
                          <span className="h-2 w-2 rounded-full bg-[#059669]" />
                          <span className="font-bold text-white text-[11px]">
                            {project.command}
                          </span>
                        </div>
                        <span className="text-[10px] text-[#059669] font-bold tracking-wider">
                          {project.commandBadge}
                        </span>
                      </div>
                      <div className="space-y-1.5 text-neutral-300">
                        {project.telemetry.map((line, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <span className="text-neutral-500 text-[10px] w-24 shrink-0 font-mono">
                              {line.label}
                            </span>
                            <span
                              className={`font-mono text-[11px] truncate ${
                                line.highlight
                                    ? "text-[#059669] font-semibold"
                                  : "text-neutral-200"
                              }`}
                            >
                              {line.text}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 4 Key Metrics Grid */}
                    <div className="grid grid-cols-2 gap-2.5 pt-2 border-t border-neutral-200 font-mono">
                      {project.metrics.map((metric, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl border border-neutral-200 bg-neutral-50 flex flex-col justify-center"
                        >
                          <div className="text-neutral-900 font-semibold text-xs sm:text-[13px]">
                            {metric.value}
                          </div>
                          <div className="text-[10px] text-neutral-500 mt-0.5 leading-snug">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                      {project.stack.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 rounded-md text-[10px] bg-neutral-100 border border-neutral-200 text-neutral-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="mt-8 pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3 relative z-10 font-mono text-xs">
                    <div className="flex items-center gap-3">
                      <Link
                        href={project.caseStudyUrl}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white px-4 py-2 font-semibold transition-all shadow-xs"
                      >
                        <span>Explore Case Study</span>
                        <span className="text-[10px]">→</span>
                      </Link>

                      {project.dossierUrl && (
                        <Link
                          href={project.dossierUrl}
                          className="hidden sm:inline-flex items-center gap-1 rounded-full border border-neutral-200 bg-neutral-100 hover:border-neutral-300 hover:text-neutral-900 px-3.5 py-2 text-neutral-700 transition-colors font-medium"
                        >
                          <span>{project.dossierLabel}</span>
                          <span className="text-[10px]">↗</span>
                        </Link>
                      )}
                    </div>

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-900 transition-colors font-medium"
                    >
                      <span>GitHub</span>
                      <span className="text-[10px]">↗</span>
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Comprehensive Experiments Section (Every Genuine Experiment) */}
        <section id="experiments" className="px-4 sm:px-6 lg:px-8 py-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            {/* Header + Search & Category Filters */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-10">
              <div>
                <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-wider text-[#059669]">
                  <span className="h-2 w-2 rounded-full bg-[#059669] animate-pulse" />
                  <span>The Empirical Archive</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-900">
                  Experiments
                </h2>
                <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
                  Every benchmark, soak test, failure analysis, and invariant verification conducted across our local runtimes. Click any experiment to view its complete technical dossier with exact local proofs.
                </p>
              </div>

              {/* Search Bar */}
              <div className="w-full sm:w-80">
                <label htmlFor="search-experiments" className="sr-only">
                  Search experiments
                </label>
                <div className="relative">
                  <input
                    id="search-experiments"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={`Search ${counts.all} experiments (e.g. kill -9, swe-bench, voice)...`}
                    className="w-full rounded-full border border-neutral-300 bg-white px-4 py-2 text-xs font-mono text-neutral-900 placeholder-neutral-400 focus:border-[#059669] focus:outline-none focus:ring-1 focus:ring-[#059669] transition-all shadow-xs"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-900 font-mono text-xs"
                      aria-label="Clear search"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-6 mb-8 overflow-x-auto scrollbar-none">
              {[
                { id: "all", label: "All Experiments", count: counts.all },
                { id: "benchmarks", label: "Benchmarks & Leaderboards", count: counts.benchmarks },
                { id: "chaos", label: "Chaos & Soak Gauntlet", count: counts.chaos },
                { id: "cognitive", label: "Cognitive & Memory", count: counts.cognitive },
                { id: "sandboxing", label: "Sandboxing & Invariants", count: counts.sandboxing },
                { id: "edge", label: "Edge & Sovereign", count: counts.edge },
              ].map((tab) => {
                const isActive = selectedCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSelectedCategory(tab.id as ExperimentCategory)}
                    className={`rounded-full px-3.5 py-1.5 font-mono text-xs transition-all whitespace-nowrap flex items-center gap-1.5 ${
                      isActive
                        ? "bg-neutral-900 text-white font-semibold shadow-xs"
                        : "border border-neutral-200 bg-neutral-50 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                        isActive
                          ? "bg-neutral-800 text-neutral-200 font-bold"
                          : "bg-neutral-200 text-neutral-600"
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Results Counter if Filtered */}
            {(selectedCategory !== "all" || searchQuery) && (
              <div className="mb-6 flex items-center justify-between text-xs font-mono text-neutral-600">
                <p>
                  Showing {filteredExperiments.length} of {LAB_EXPERIMENTS.length} experiments
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    setSearchQuery("");
                  }}
                  className="text-[#059669] hover:underline font-semibold"
                >
                  Reset filters
                </button>
              </div>
            )}

            {/* Experiments Grid (Links to /labs/[id]) */}
            {filteredExperiments.length === 0 ? (
              <div className="py-16 text-center border border-dashed border-neutral-200 rounded-xl bg-neutral-50/50">
                <p className="font-mono text-sm text-neutral-500">
                  No experiments found matching &quot;{searchQuery}&quot;.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="mt-3 text-xs font-mono text-[#059669] underline font-semibold"
                >
                  Clear search query
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-neutral-200">
                {filteredExperiments.map((exp, idx) => (
                  <article
                    key={exp.id}
                    className={`group relative flex flex-col justify-between p-6 sm:p-8 border-b border-neutral-200 transition-colors hover:bg-neutral-50/80 cursor-pointer ${
                      idx % 3 !== 0 ? "lg:border-l lg:border-neutral-200" : ""
                    } ${idx % 2 !== 0 ? "md:max-lg:border-l md:max-lg:border-neutral-200" : ""}`}
                  >
                    {/* Stretched Link to Dedicated Lab Experiment Page */}
                    <Link
                      href={`/labs/${exp.id}`}
                      className="absolute inset-0 z-10"
                      aria-label={exp.name}
                    />

                    {/* Left edge emerald hover indicator slider */}
                    <span
                      className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-[#059669] opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 z-20"
                      aria-hidden="true"
                    />

                    {/* Top Content */}
                    <div className="relative z-0 pointer-events-none">
                      {/* Category & Status Row */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
                          {exp.categoryLabel}
                        </span>

                        {/* Status Badge */}
                        <span
                          className={`rounded-full px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                            exp.status === "VERIFIED"
                              ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                              : exp.status === "CERTIFIED"
                              ? "border border-purple-200 bg-purple-50 text-purple-700"
                              : exp.status === "AIR-GAPPED"
                              ? "border border-cyan-200 bg-cyan-50 text-cyan-800"
                              : exp.status === "POST-MORTEM"
                              ? "border border-amber-200 bg-amber-50 text-amber-800"
                              : "border border-neutral-200 bg-neutral-100 text-neutral-700"
                          }`}
                        >
                          {exp.status}
                        </span>
                      </div>

                      {/* Experiment Name */}
                      <h3 className="text-xl font-medium tracking-tight text-neutral-900 group-hover:text-[#059669] transition-colors">
                        {exp.name}
                      </h3>

                      {/* Prominent Monospace Metric Display */}
                      <div className="mt-3 rounded-lg border border-neutral-200 bg-neutral-50 p-2.5 font-mono">
                        <div className="text-[10px] text-neutral-500 uppercase tracking-wider">
                          Measured Metric
                        </div>
                        <div
                          className={`text-sm font-bold ${
                            exp.metricHighlight
                              ? "text-[#059669]"
                              : "text-neutral-900"
                          }`}
                        >
                          {exp.metric}
                        </div>
                      </div>

                      {/* Finding & Description */}
                      <p className="mt-4 text-xs text-neutral-600 leading-relaxed line-clamp-3">
                        {exp.hypothesis}
                      </p>

                      {/* Target Model / Engine */}
                      <div className="mt-4 pt-3 border-t border-neutral-200 flex flex-col gap-1 font-mono text-[11px] text-neutral-500">
                        <p className="truncate">
                          <span className="text-neutral-700 font-medium">Target:</span> {exp.target}
                        </p>
                        <p className="truncate">
                          <span className="text-neutral-700 font-medium">Scope:</span> {exp.dataset}
                        </p>
                      </div>
                    </div>

                    {/* Bottom Metadata & Source Link */}
                    <div className="mt-6 pt-4 border-t border-neutral-200 flex items-center justify-between relative z-0 pointer-events-none">
                      <span className="inline-flex items-center gap-1 font-mono text-xs text-neutral-700 group-hover:text-[#059669] transition-colors font-medium">
                        <span>View Details &amp; Proofs</span>
                        <span className="text-[10px]">→</span>
                      </span>

                      <span
                        className="font-mono text-[10px] text-neutral-500 truncate max-w-[150px]"
                        title={exp.proof.filePath}
                      >
                        {exp.proof.filePath.split("/").filter(Boolean).pop()}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Section: Labs Products Grid */}
        <section id="products" className="px-4 sm:px-6 lg:px-8 py-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <div className="flex items-center gap-2 mb-2 font-mono text-xs uppercase tracking-wider text-[#059669]">
                <span>Production Kernels</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-900">
                Labs products
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
                Architectural kernels and invariant-backed tools that evolved out of empirical research and are actively maintained in CI.
              </p>
            </div>

            {/* 3-Column Grid with Divider Lines & Left Hover Slider */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-neutral-200">
              {LABS_PRODUCTS.map((prod, idx) => (
                <article
                  key={prod.id}
                  className={`group relative flex flex-col justify-between p-6 sm:p-8 border-b border-neutral-200 transition-colors hover:bg-neutral-50 cursor-pointer ${
                    idx % 3 !== 0 ? "lg:border-l lg:border-neutral-200" : ""
                  } ${idx % 2 !== 0 ? "md:max-lg:border-l md:max-lg:border-neutral-200" : ""}`}
                >
                  <Link
                    href={prod.url}
                    className="absolute inset-0 z-10"
                    aria-label={prod.name}
                  />

                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-neutral-900 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 z-20"
                    aria-hidden="true"
                  />

                  <div className="relative z-0 pointer-events-none">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-[22px] font-medium tracking-tight text-neutral-900 group-hover:text-[#059669] transition-colors">
                        {prod.name}
                      </h3>
                      {prod.badge && (
                        <span className="rounded-full border border-neutral-200 bg-neutral-100 px-2 py-0.5 font-mono text-[10px] text-neutral-700 font-medium">
                          {prod.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-neutral-600 leading-relaxed max-w-[36ch]">
                      {prod.desc}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between pt-4 relative z-0 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-white px-3 py-1 font-mono text-xs text-neutral-700 group-hover:border-[#059669] group-hover:text-[#059669] transition-all font-medium shadow-xs">
                      <span>Explore</span>
                      <span className="text-[10px]">→</span>
                    </span>

                    <span className="font-mono text-xs text-neutral-600 font-medium">
                      {prod.metric}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Classifications */}
        <section id="classifications" className="px-4 sm:px-6 lg:px-8 py-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-900 mb-3">
              Classifications
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed mb-14">
              Each project is classified by its current stage, so you know what&apos;s actively maintained, what&apos;s still taking shape, and what&apos;s no longer in development.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-12 border-t border-neutral-200 pt-8">
              <div>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">
                  Labs products
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Projects that have proven useful and resilient over time. Maintained, invariant-verified in CI, and built to be relied on.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">
                  Active experiments
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Projects we are building and learning from right now. Expect fast iteration, empirical benchmarks, and breaking changes.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium text-neutral-900 mb-2">
                  Past experiments &amp; audits
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  Projects no longer in development. Some became foundational kernels, some folded into existing architectures, and some showed us what to avoid.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Section: Past Experiments & Post-Mortems */}
        <section id="archive" className="px-4 sm:px-6 lg:px-8 py-20 border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            <div className="mb-12">
              <h2 className="text-3xl sm:text-4xl font-normal tracking-tight text-neutral-900">
                Past experiments &amp; post-mortems
              </h2>
              <p className="mt-2 text-sm sm:text-base text-neutral-600 max-w-2xl leading-relaxed">
                Failure mode audits and decommissioned approaches. Engineering breakthroughs come from facing failure directly and verifying fixes in production code.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-neutral-200">
              {PAST_EXPERIMENTS.map((past, idx) => (
                <article
                  key={past.id}
                  className={`group relative flex flex-col justify-between p-6 sm:p-8 border-b border-neutral-200 transition-colors hover:bg-neutral-50 cursor-pointer ${
                    idx % 3 !== 0 ? "lg:border-l lg:border-neutral-200" : ""
                  } ${idx % 2 !== 0 ? "md:max-lg:border-l md:max-lg:border-neutral-200" : ""}`}
                >
                  <Link
                    href={past.url}
                    className="absolute inset-0 z-10"
                    aria-label={past.name}
                  />

                  <span
                    className="pointer-events-none absolute inset-y-0 left-0 w-[2px] bg-amber-500 opacity-0 transition-opacity duration-300 ease-out group-hover:opacity-100 z-20"
                    aria-hidden="true"
                  />

                  <div className="relative z-0 pointer-events-none">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <h3 className="text-[22px] font-medium tracking-tight text-neutral-900 group-hover:text-amber-700 transition-colors">
                        {past.name}
                      </h3>
                      {past.badge && (
                        <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 font-mono text-[10px] text-amber-800 font-medium">
                          {past.badge}
                        </span>
                      )}
                    </div>
                    <p className="mt-2 text-sm text-neutral-600 leading-relaxed max-w-[36ch]">
                      {past.desc}
                    </p>
                  </div>

                  <div className="mt-8 flex items-center justify-between pt-4 relative z-0 pointer-events-none">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-neutral-700 group-hover:text-neutral-900 underline decoration-neutral-300 underline-offset-4 font-medium">
                      <span>Read Post-Mortem</span>
                      <span>→</span>
                    </span>

                    <span className="font-mono text-xs text-neutral-500 font-medium">
                      {past.metric}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section: Bottom Pixel Marquee ("Experiment in public.") */}
        <section className="relative px-4 sm:px-6 lg:px-8 py-24 sm:py-36 overflow-hidden border-b border-neutral-200">
          <div className="mx-auto max-w-7xl">
            {/* Massive Pixel Text */}
            <div className="overflow-x-auto overflow-y-hidden py-4 scrollbar-none select-none">
              <p className="font-pixel-square text-4xl sm:text-6xl md:text-8xl lg:text-[100px] font-medium tracking-tight text-neutral-900 uppercase whitespace-nowrap leading-none">
                Experiment in public.
              </p>
            </div>

            <p className="mt-6 font-mono text-sm sm:text-base text-neutral-600 max-w-xl">
              Every failure mode documented. Every invariant verified in code.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                href="/blog"
                className="rounded-full border border-neutral-300 bg-neutral-900 text-white hover:bg-neutral-800 px-6 py-2.5 font-mono text-xs font-bold transition-all shadow-xs"
              >
                Read 62 Lab Notes in Blog ↗
              </Link>
              <a
                href="https://github.com/Ashish-Dhankecha"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-neutral-200 bg-neutral-100 text-neutral-900 hover:border-[#059669] hover:text-[#059669] px-6 py-2.5 font-mono text-xs font-bold transition-all"
              >
                GitHub Repositories ↗
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Dedicated Vercel Labs Directory Footer */}
      <footer className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 text-sm text-neutral-500 font-sans">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-12 border-b border-neutral-200">
          <div>
            <h4 className="font-mono text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">
              Directory
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <a href="#projects" className="hover:text-[#059669] transition-colors">
                  Featured Projects (2)
                </a>
              </li>
              <li>
                <a href="#experiments" className="hover:text-[#059669] transition-colors">
                  All {counts.all} Experiments
                </a>
              </li>
              <li>
                <a href="#products" className="hover:text-neutral-900 transition-colors">
                  Labs Products
                </a>
              </li>
              <li>
                <a href="#classifications" className="hover:text-neutral-900 transition-colors">
                  Classifications
                </a>
              </li>
              <li>
                <a href="#archive" className="hover:text-neutral-900 transition-colors">
                  Past Experiments
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">
              Core Runtimes
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link href="/labs/aeon" className="hover:text-[#059669] transition-colors">
                  ÆON Cognitive OS
                </Link>
              </li>
              <li>
                <Link href="/labs/sih" className="hover:text-[#059669] transition-colors">
                  SIH26117 Sovereign Workbench
                </Link>
              </li>
              <li>
                <Link href="/blog/sub-2b-model-benchmark-aeon" className="hover:text-neutral-900 transition-colors">
                  llama.cpp Quantized SLMs
                </Link>
              </li>
              <li>
                <Link href="/labs/vacuous-success-bug-elimination" className="hover:text-neutral-900 transition-colors">
                  Truth Guard Invariants
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">
              Research &amp; Notes
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link href="/blog" className="hover:text-neutral-900 transition-colors">
                  All 62 Lab Articles
                </Link>
              </li>
              <li>
                <Link href="/blog/behavioral-integrity-audit-aeon" className="hover:text-neutral-900 transition-colors">
                  Behavioral Integrity Audits
                </Link>
              </li>
              <li>
                <Link href="/labs/destructive-db-teardown-interlock" className="hover:text-neutral-900 transition-colors">
                  Destructive Test Interlocks
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs font-semibold text-neutral-900 uppercase tracking-wider mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-xs font-mono">
              <li>
                <Link href="/" className="hover:text-neutral-900 transition-colors">
                  Main Portfolio
                </Link>
              </li>
              <li>
                <a
                  href="https://github.com/Ashish-Dhankecha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 transition-colors"
                >
                  GitHub (github.com/Ashish-Dhankecha)
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/ashish-dhankecha"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-neutral-900 transition-colors"
                >
                  LinkedIn (linkedin.com/in/ashish-dhankecha)
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="hover:text-[#059669] transition-colors text-left"
                >
                  {copiedEmail ? "ashishdhankecha256@gmail.com copied! ✓" : "Copy ashishdhankecha256@gmail.com"}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <p>© {new Date().getFullYear()} Ashish Labs · Surat, Gujarat, India</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
            <span>All invariants verified. Zero empty passes.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

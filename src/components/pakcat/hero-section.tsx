"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

const ROLES = [
  "building cognitive OS kernels",
  "engineering local SLM runtimes",
  "architecting agentic workflows",
  "evaluating multi-agent systems",
];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-[640px] sm:min-h-[720px] flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#faf6f0] text-neutral-900"
    >
      {/* Main Hero Container */}
      <div className="relative mx-auto flex max-w-5xl flex-col items-center gap-6 sm:gap-7 text-center z-10 w-full">
        {/* Status Pill Badge (Labs Emerald Style) */}
        <div className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669] shadow-xs">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#059669] opacity-75"></span>
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#059669]"></span>
          </span>
          <span>Open for Systems Collaboration</span>
        </div>

        {/* Primary Headline */}
        <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-neutral-900 leading-[1.1] select-none">
          Hi, I&apos;m{" "}
          <span className="text-[#059669]">
            Ashish Dhankecha
          </span>
        </h1>

        {/* Dynamic Status Terminal Pill */}
        <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-xl border border-[#e8dfd1] bg-[#f3ede2] px-4 sm:px-5 py-2 font-mono text-xs sm:text-sm md:text-base text-neutral-700 shadow-xs">
          <span className="text-[#059669] font-bold" aria-hidden="true">
            ▸
          </span>
          <span className="text-neutral-500">currently:</span>
          <span className="font-semibold text-neutral-900 transition-all duration-300 min-w-[210px] sm:min-w-[280px] text-left">
            {ROLES[roleIndex]}
          </span>
          <span className="animate-pulse text-[#059669] font-bold" aria-hidden="true">
            ▮
          </span>
        </div>

        {/* Subtitle / Bio summary */}
        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-600 font-sans">
          Building intelligent systems that ship — from local SLM benchmarks to sovereign cognitive runtimes.
        </p>

        {/* Core Domains */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 font-mono text-xs">
          <span className="rounded-full border border-[#e8dfd1] bg-[#f3ede2] px-3 py-1 font-semibold text-neutral-700">
            AI / ML
          </span>
          <span className="rounded-full border border-[#e8dfd1] bg-[#f3ede2] px-3 py-1 font-semibold text-neutral-700">
            SYSTEMS
          </span>
          <span className="rounded-full border border-[#e8dfd1] bg-[#f3ede2] px-3 py-1 font-semibold text-neutral-700">
            AUTONOMOUS AGENTS
          </span>
        </div>

        {/* Action CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 sm:gap-4 pt-2">
          <Link
            href="/#projects"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-mono font-medium px-7 sm:px-8 py-3 text-sm sm:text-base shadow-sm hover:shadow-emerald-500/20 active:translate-y-[1px] transition-all"
          >
            <span>View My Work</span>
            <span className="text-sm font-semibold">↓</span>
          </Link>

          <a
            href={siteConfig.labUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#e8dfd1] bg-[#f3ede2] hover:bg-[#ece5d8] text-neutral-900 font-mono font-medium px-7 sm:px-8 py-3 text-sm sm:text-base shadow-xs active:translate-y-[1px] transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span>Ashish Labs</span>
            <span className="text-xs text-neutral-500">[24]</span>
          </a>
        </div>
      </div>
    </section>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";

const ROLES = [
  "building cognitive OS kernels",
  "engineering local SLM runtimes",
  "architecting agentic workflows",
  "evaluating multi-agent systems",
];

const STATS = [
  {
    value: "28+",
    label: "packages in acyclic uv monorepo",
    href: "/projects/aeon",
  },
  {
    value: "100%",
    label: "local offline SLM inference",
    href: "/labs/sub-2b-model-benchmark-aeon",
  },
  {
    value: "62",
    label: "technical lab notes published",
    href: "/blog",
  },
  {
    value: "∞",
    label: "curiosity & first-principles resolve",
    href: "/labs",
  },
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
      className="relative min-h-[640px] sm:min-h-[720px] flex flex-col items-center justify-center pt-24 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden bg-black text-white"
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
        <h1 className="font-sans text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white leading-[1.1] select-none">
          Hi, I&apos;m{" "}
          <span className="text-[#059669]">
            Ashish Dhankecha
          </span>
        </h1>

        {/* Dynamic Status Terminal Pill */}
        <div className="inline-flex items-center gap-2 sm:gap-2.5 rounded-xl border border-neutral-800 bg-neutral-900/80 px-4 sm:px-5 py-2 font-mono text-xs sm:text-sm md:text-base text-neutral-300 shadow-xs">
          <span className="text-[#059669] font-bold" aria-hidden="true">
            ▸
          </span>
          <span className="text-neutral-500">currently:</span>
          <span className="font-semibold text-white transition-all duration-300 min-w-[210px] sm:min-w-[280px] text-left">
            {ROLES[roleIndex]}
          </span>
          <span className="animate-pulse text-[#059669] font-bold" aria-hidden="true">
            ▮
          </span>
        </div>

        {/* Subtitle / Bio summary */}
        <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-neutral-400 font-sans">
          Building intelligent systems that ship — from local SLM benchmarks to sovereign cognitive runtimes.
        </p>

        {/* Core Domains */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-1 font-mono text-xs">
          <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 font-semibold text-neutral-300">
            AI / ML
          </span>
          <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 font-semibold text-neutral-300">
            SYSTEMS
          </span>
          <span className="rounded-full border border-neutral-800 bg-neutral-900/60 px-3 py-1 font-semibold text-neutral-300">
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

          <Link
            href="/labs"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 text-white font-mono font-medium px-7 sm:px-8 py-3 text-sm sm:text-base shadow-xs active:translate-y-[1px] transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
            <span>Ashish Labs</span>
            <span className="text-xs text-neutral-400">[24]</span>
          </Link>
        </div>

        {/* 4 Stat Cards (Image 1 from User Specification) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full pt-8 text-left">
          {STATS.map((stat) => (
            <Link
              key={stat.label}
              href={stat.href}
              className="group rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 hover:border-neutral-700 hover:bg-neutral-900 transition-all flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-3xl sm:text-4xl font-extrabold text-[#059669] tracking-tight">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-neutral-300 font-sans leading-snug">
                  {stat.label}
                </p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 font-mono text-xs text-[#059669] group-hover:text-[#10b981] group-hover:translate-x-1 transition-all">
                <span>see for yourself</span>
                <span>→</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

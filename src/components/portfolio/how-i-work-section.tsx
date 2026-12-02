import React from "react";

const PHASES = [
  {
    num: "01",
    badge: "PHASE 01",
    title: "Understand",
    subtitle: "Break the problem down.",
    description:
      "Analyze the objective from first principles. Understand the mathematical bounds, requirements, and constraints before writing a single line of code.",
  },
  {
    num: "02",
    badge: "PHASE 02",
    title: "Learn",
    subtitle: "Identify what I don't know.",
    description:
      "Never fear unfamiliar tools. Investigate missing knowledge, study source code, read papers, and quickly master whatever technology the problem demands.",
  },
  {
    num: "03",
    badge: "PHASE 03",
    title: "Architect",
    subtitle: "Design the simplest system that can work.",
    description:
      "Define explicit subsystem boundaries, write architectural decision records (ADRs), avoid dependency bloat, and establish mechanical invariant gates.",
  },
  {
    num: "04",
    badge: "PHASE 04",
    title: "Build",
    subtitle: "Turn the design into reality.",
    description:
      "Write clean, strictly typed, modular code. Implement execution kernels, event buses, data schemas, and interfaces with mechanical empathy.",
  },
  {
    num: "05",
    badge: "PHASE 05",
    title: "Test",
    subtitle: "Try to break it.",
    description:
      "Subject the live implementation to empirical stress tests: benchmark latencies, evaluate failure modes, and detect mock-testing illusions.",
  },
  {
    num: "06",
    badge: "PHASE 06",
    title: "Improve",
    subtitle: "Fix what fails.",
    description:
      "Eliminate vacuous successes, patch root causes rather than symptoms, harden truth boundaries, and iterate until the system is rock solid.",
  },
];

export function HowIWorkSection() {
  return (
    <section
      id="process"
      aria-labelledby="how-i-work-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
          - Engineering Process
        </p>
        <h2
          id="how-i-work-heading"
          className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
        >
          How I Work
        </h2>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          A disciplined 6-step loop from first principles to reliable,
          verifiable software.
        </p>
      </div>

      {/* 6-Phase Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {PHASES.map((phase) => (
          <article
            key={phase.num}
            className="spatial-glass flex flex-col rounded-3xl p-6 sm:p-7"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="font-mono text-2xl font-bold tracking-tight text-[#10b981]">
                {phase.num}
              </span>
              <span className="clay-pill rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                {phase.badge}
              </span>
            </div>

            <h3 className="mt-5 font-sans text-xl font-bold text-zinc-50">
              {phase.title}
            </h3>
            <p className="mt-1 font-mono text-xs font-medium text-[#10b981]">
              {phase.subtitle}
            </p>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {phase.description}
            </p>
          </article>
        ))}
      </div>

      {/* Core Execution Principle Banner */}
      <div className="spatial-glass mt-8 rounded-3xl px-6 py-8 text-center sm:px-10 sm:py-10">
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#10b981]">
          Core Execution Principle
        </p>
        <blockquote className="mx-auto mt-3 max-w-3xl font-sans text-xl font-bold leading-snug text-zinc-50 sm:text-2xl">
          &ldquo;I don&apos;t need to know everything before I start. I need to
          know how to figure it out.&rdquo;
        </blockquote>
        <p className="mt-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
          I WILL MAKE IT HAPPEN. NO MATTER WHAT.
        </p>
      </div>
    </section>
  );
}

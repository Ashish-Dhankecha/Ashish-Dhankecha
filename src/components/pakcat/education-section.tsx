"use client";

import React from "react";

const DISCIPLINES = [
  {
    title: "Systems Programming & OS Architecture",
    subtitle: "Linux Kernel, POSIX, Memory Barriers & Process Isolation",
    desc: "Deep grounding in low-level resource management, synchronous vs asynchronous I/O, file descriptors, and hardware virtualization.",
  },
  {
    title: "Cognitive Runtimes & Local SLMs",
    subtitle: "llama.cpp Quantization, GGUF, Memory Gates & State Machines",
    desc: "Formulating autonomous agent workflows as mathematically verifiable state transitions with bounded token contexts and tool sandboxes.",
  },
  {
    title: "Empirical Verification & Testing",
    subtitle: "AST Static Analysis, Invariant Test Suites & Failure Audits",
    desc: "Rejecting superficial demo passes in favor of AST validation, acyclic graph enforcement, and destructive test interlocks.",
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-200 bg-white text-neutral-900"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow and Heading in Labs theme */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            05 — Education
          </span>

          <h2
            id="education-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900"
          >
            Credentials &amp; foundations
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-neutral-600 mx-auto font-sans">
            The formal groundwork — degree, core systems theory, and continued learning.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-2 items-start">
          {/* Left Column: Degree Card */}
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6 sm:p-8 space-y-4 shadow-sm hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all duration-200">
            <p className="font-mono text-xs font-bold tracking-widest text-[#059669] uppercase">
              2024 — PRESENT
            </p>

            <div>
              <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-neutral-900">
                Bachelor of Engineering
              </h3>
              <p className="mt-1 text-lg text-[#059669] font-semibold">
                Computer Engineering
              </p>
            </div>

            <div className="pt-2 border-t border-neutral-200">
              <p className="font-sans font-bold text-neutral-900 text-base">
                SSASIT, Surat · Gujarat Technological University
              </p>
              <p className="mt-1 text-sm text-neutral-500">
                Surat, Gujarat, India
              </p>
            </div>

            <div className="pt-3">
              <p className="font-mono text-[11px] font-bold text-neutral-500 uppercase tracking-wider mb-2">
                Academic Focus
              </p>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px] text-neutral-700">
                <span className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1">
                  Operating Systems
                </span>
                <span className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1">
                  Computer Architecture
                </span>
                <span className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1">
                  Discrete Math
                </span>
                <span className="rounded-md border border-neutral-200 bg-neutral-100 px-2.5 py-1">
                  Distributed Systems
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Core Foundational Disciplines */}
          <div className="space-y-6">
            <h3 className="font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
              FOUNDATIONAL DISCIPLINES
            </h3>

            <div className="space-y-4">
              {DISCIPLINES.map((d, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl border border-neutral-200 bg-neutral-50 p-5 shadow-sm hover:border-neutral-300 hover:bg-white hover:shadow-md transition-all duration-200"
                >
                  <h4 className="font-sans font-bold text-neutral-900 text-base">
                    {d.title}
                  </h4>
                  <p className="mt-0.5 font-mono text-xs text-[#059669] font-semibold">
                    {d.subtitle}
                  </p>
                  <p className="mt-2 text-xs sm:text-sm text-neutral-600 leading-relaxed font-sans">
                    {d.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

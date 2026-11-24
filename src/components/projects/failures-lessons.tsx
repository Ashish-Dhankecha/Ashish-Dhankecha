import React from "react";
import Link from "next/link";
import { FailureAndLesson } from "@/types/project-case-study";

interface FailuresLessonsProps {
  failures: FailureAndLesson[];
}

export function FailuresLessons({ failures }: FailuresLessonsProps) {
  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container">
        {/* Header with high visual distinction */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="w-2.5 h-2.5 rounded-full bg-rose-500 shadow-[0_0_12px_rgba(244,63,94,0.5)] animate-pulse" />
            <span className="font-mono text-xs text-rose-600 uppercase tracking-widest font-semibold border border-rose-200 bg-rose-50 px-2.5 py-0.5 rounded-full">
              10 // WHAT BROKE · EMPIRICAL FAILURES &amp; POST-MORTEMS
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
            Failures, Bugs &amp; Root Causes
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mt-3">
            Engineering credibility is proven by how you handle failure. These are real, documented post-mortems
            from live operation—demonstrating root-cause discovery, architectural interlocks, and lessons learned.
          </p>
        </div>

        <div className="space-y-8">
          {failures.map((item, idx) => (
            <div
              key={idx}
              className="p-6 sm:p-8 rounded-2xl border-l-4 border-l-rose-500 border-y border-r border-neutral-200 bg-neutral-50 space-y-6 shadow-xs relative overflow-hidden"
            >
              {/* Card Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 pb-4 border-b border-neutral-200">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-rose-700 bg-rose-50 border border-rose-200 px-3 py-0.5 rounded-full font-semibold">
                    {item.badge || "POST-MORTEM"}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-bold text-neutral-900 font-sans">
                    {item.title}
                  </h3>
                </div>
                {item.verifiedEvidence && (
                  <span className="text-[11px] font-mono text-neutral-500">
                    Lab Report:{" "}
                    <Link
                      href={
                        item.verifiedEvidence.startsWith("lab-content/")
                          ? `/lab/${item.verifiedEvidence.replace(/^lab-content\//, "").replace(/\.md$/, "").toLowerCase()}`
                          : `/${item.verifiedEvidence.replace(/\.md$/, "")}`
                      }
                      className="text-[#059669] hover:text-[#047857] hover:underline transition-colors font-medium"
                    >
                      [{item.verifiedEvidence.split("/").pop()}]
                    </Link>
                  </span>
                )}
              </div>

              {/* The Failure & Root Cause in 2 Columns */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="p-5 bg-rose-50/70 border border-rose-200 rounded-xl space-y-2">
                  <span className="font-mono text-xs text-rose-700 uppercase tracking-wider block font-semibold">
                    WHAT BROKE / SYMPTOM
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-900 font-sans leading-relaxed">
                    {item.failure}
                  </p>
                </div>

                <div className="p-5 bg-amber-50/60 border border-amber-200 rounded-xl space-y-2">
                  <span className="font-mono text-xs text-amber-800 uppercase tracking-wider block font-semibold">
                    TECHNICAL ROOT CAUSE
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-800 font-sans leading-relaxed">
                    {item.rootCause}
                  </p>
                </div>
              </div>

              {/* Attempted vs Final Fix */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider block font-semibold">
                    ATTEMPTED (NAIVE) FIX
                  </span>
                  <p className="text-neutral-600 font-sans leading-relaxed p-4 bg-white border border-neutral-200 rounded-xl">
                    {item.attemptedFix}
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="font-mono text-[10px] text-[#059669] uppercase tracking-wider block font-semibold">
                    FINAL ARCHITECTURAL RESOLUTION
                  </span>
                  <p className="text-neutral-900 font-sans leading-relaxed p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl">
                    {item.finalFix}
                  </p>
                </div>
              </div>

              {/* Engineering Lesson Banner */}
              <div className="p-5 bg-emerald-50/80 border border-emerald-300 rounded-xl flex items-start gap-3 shadow-xs">
                <span className="font-mono text-xs text-[#059669] shrink-0 font-bold">
                  ⚡ LESSON:
                </span>
                <p className="text-xs sm:text-sm font-sans font-medium text-neutral-900 leading-relaxed italic">
                  &ldquo;{item.lesson}&rdquo;
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

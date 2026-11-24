import React from "react";
import { HardProblem } from "@/types/project-case-study";

interface DifficultProblemsProps {
  problems: HardProblem[];
}

export function DifficultProblems({ problems }: DifficultProblemsProps) {
  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              09 // HARD PROBLEMS &amp; PATHOLOGICAL EDGE CASES
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
            Complex Problems Encountered
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mt-3">
            The engineering challenges that resisted simple tutorial solutions—requiring deep root-cause diagnosis,
            Linux kernel tracing, and iterative architectural refactors.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {problems.map((prob, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 flex flex-col justify-between space-y-6 shadow-xs hover:border-[#059669] hover:bg-neutral-100/50 transition-all"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-200">
                  <span className="font-mono text-xs text-[#059669] uppercase tracking-wider font-semibold">
                    HARD PROBLEM 0{idx + 1}
                  </span>
                  <span className="font-mono text-[10px] text-emerald-700 flex items-center gap-1 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
                    RESOLVED
                  </span>
                </div>

                <h3 className="text-lg font-bold text-neutral-900 font-sans">
                  {prob.title}
                </h3>

                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] text-[#059669] uppercase tracking-wider block font-semibold">
                    WHY IT WAS DIFFICULT
                  </span>
                  <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                    {prob.whyDifficult}
                  </p>
                </div>

                <div className="p-4 bg-rose-50/70 border border-rose-200 rounded-xl space-y-1.5 text-xs">
                  <span className="font-mono text-[10px] text-rose-700 uppercase tracking-wider block font-semibold">
                    WHAT FAILED INITIALLY
                  </span>
                  <p className="text-neutral-700 font-sans leading-relaxed">
                    {prob.whatFailed}
                  </p>
                </div>

                <div className="p-4 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-1.5 text-xs">
                  <span className="font-mono text-[10px] text-[#059669] uppercase tracking-wider block font-semibold">
                    FINAL WORKING APPROACH
                  </span>
                  <p className="text-neutral-800 font-sans leading-relaxed">
                    {prob.finalApproach}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-200 font-mono text-xs text-neutral-500 flex items-center justify-between">
                <span>Current State:</span>
                <span className="text-[#059669] font-medium">
                  {prob.currentState}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

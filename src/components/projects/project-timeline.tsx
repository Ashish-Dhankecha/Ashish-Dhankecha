"use client";

import React, { useState } from "react";
import { TimelineEvent } from "@/types/project-case-study";

interface ProjectTimelineProps {
  timeline: TimelineEvent[];
}

export function ProjectTimeline({ timeline }: ProjectTimelineProps) {
  const [activePhaseIndex, setActivePhaseIndex] = useState<number>(0);
  const activeEvent = timeline[activePhaseIndex] || timeline[0];

  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container">
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              11 // SYSTEM EVOLUTION &amp; ITERATION TIMELINE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
            Iterative Development History
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mt-3">
            Systems evolve through empirical feedback loops. Select any phase below to inspect what changed,
            the architectural rationale, and the concrete result.
          </p>
        </div>

        {/* Timeline Navigation Tabs */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {timeline.map((event, idx) => {
            const isActive = activePhaseIndex === idx;
            return (
              <button
                key={event.phase}
                type="button"
                onClick={() => setActivePhaseIndex(idx)}
                className={`p-4 text-left rounded-xl border transition-all text-xs font-mono space-y-1.5 cursor-pointer ${
                  isActive
                    ? "bg-emerald-50 border-[#059669] text-neutral-900 shadow-xs ring-1 ring-[#059669]"
                    : "bg-white border-neutral-200 hover:border-[#059669] hover:bg-neutral-50 text-neutral-700"
                }`}
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="text-[#059669] font-bold">
                    {event.phase}
                  </span>
                  <span className="text-neutral-500">{event.date}</span>
                </div>
                <div className="font-bold text-neutral-900 truncate font-sans text-sm">
                  {event.title}
                </div>
                <div className="text-[10px] text-[#059669] font-medium">
                  {isActive ? "● VIEWING" : "SELECT →"}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Phase Deep Dive Detail Card */}
        {activeEvent && (
          <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-6 shadow-xs">
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3 pb-5 border-b border-neutral-200">
              <div>
                <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block mb-1 font-semibold">
                  {activeEvent.phase} · {activeEvent.date}
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans">
                  {activeEvent.title}
                </h3>
              </div>
              <span className="font-mono text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full shrink-0 font-medium">
                STATUS: {activeEvent.status}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm font-sans">
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] text-[#059669] uppercase tracking-wider block font-semibold">
                    WHAT CHANGED IN THE CODEBASE
                  </span>
                  <p className="text-neutral-900 leading-relaxed font-medium">
                    {activeEvent.whatChanged}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] text-cyan-700 uppercase tracking-wider block font-semibold">
                    ARCHITECTURAL RATIONALE (WHY)
                  </span>
                  <p className="text-neutral-600 leading-relaxed">
                    {activeEvent.why}
                  </p>
                </div>
              </div>

              <div className="space-y-5">
                <div className="space-y-1.5">
                  <span className="font-mono text-[10px] text-amber-800 uppercase tracking-wider block font-semibold">
                    CONCRETE IMPLEMENTATION
                  </span>
                  <p className="text-neutral-600 leading-relaxed">
                    {activeEvent.implementation}
                  </p>
                </div>

                <div className="p-5 bg-emerald-50/70 border-l-4 border-[#059669] rounded-r-xl border-y border-r border-emerald-200/80 space-y-1.5 shadow-xs">
                  <span className="font-mono text-[10px] text-[#059669] uppercase tracking-wider block font-semibold">
                    MEASURED RESULT
                  </span>
                  <p className="text-neutral-900 leading-relaxed font-medium">
                    {activeEvent.result}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

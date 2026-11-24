import React from "react";
import { ProjectCurrentState, ProjectNext } from "@/types/project-case-study";

interface CurrentStateNextProps {
  currentState: ProjectCurrentState;
  next: ProjectNext;
}

export function CurrentStateNext({
  currentState,
  next,
}: CurrentStateNextProps) {
  const statusColors = {
    ACTIVE: "text-emerald-700 bg-emerald-50 border-emerald-200",
    MAINTAINED: "text-cyan-800 bg-cyan-50 border-cyan-200",
    EXPERIMENTAL: "text-amber-800 bg-amber-50 border-amber-200",
    ARCHIVED: "text-neutral-600 bg-neutral-100 border-neutral-200",
    SUPERSEDED: "text-amber-800 bg-amber-50 border-amber-200",
  }[currentState.status];

  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container space-y-16">
        {/* ============================================================== */}
        {/* 17 — CURRENT STATE                                             */}
        {/* ============================================================== */}
        <div>
          <div className="flex items-center justify-between gap-3 mb-4">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              17 // CURRENT STATE &amp; PRODUCTION STATUS
            </span>
            <span
              className={`font-mono text-xs uppercase px-3.5 py-1 rounded-full border font-semibold flex items-center gap-1.5 ${statusColors}`}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
              {currentState.status}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight mb-4">
            Honest Status Assessment
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mb-10">
            {currentState.summary}
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* What Works */}
            <div className="p-6 sm:p-7 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-4 shadow-xs">
              <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block font-semibold">
                ✓ WHAT CURRENTLY WORKS &amp; PASSES TESTS
              </span>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-900 font-sans">
                {currentState.whatWorks.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-[#059669] font-mono mt-0.5 font-bold">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What is Incomplete / Unfinished */}
            <div className="p-6 sm:p-7 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-4 shadow-xs">
              <span className="font-mono text-xs text-amber-800 uppercase tracking-wider block font-semibold">
                ⚠ WHAT IS INCOMPLETE OR DEFERRED
              </span>
              <ul className="space-y-2.5 text-xs sm:text-sm text-neutral-700 font-sans">
                {currentState.whatIsIncomplete.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="text-amber-600 font-mono mt-0.5">⚠</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* What Remains to be Done */}
            {currentState.whatRemains.length > 0 && (
              <div className="p-6 rounded-2xl bg-white border border-neutral-200 space-y-3 shadow-xs">
                <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider block font-semibold">
                  [ LONG-HORIZON WORK REMAINING ]
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-700 font-sans">
                  {currentState.whatRemains.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-cyan-700 font-mono">→</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* What I Would Change Today */}
            {currentState.whatIWouldChangeToday.length > 0 && (
              <div className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3 shadow-xs">
                <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block font-semibold">
                  [ HINDSIGHT: WHAT I WOULD CHANGE TODAY ]
                </span>
                <ul className="space-y-2 text-xs sm:text-sm text-neutral-900 font-sans italic">
                  {currentState.whatIWouldChangeToday.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-[#059669] font-mono not-italic font-bold">⚡</span>
                      <span>&ldquo;{item}&rdquo;</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 18 — WHAT'S NEXT                                               */}
        {/* ============================================================== */}
        <div className="pt-14 border-t border-neutral-200">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              18 // WHAT&apos;S NEXT · FUTURE PLANS
            </span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans mb-3">
            Documented Future Directions
          </h3>

          <div className="text-xs font-mono text-amber-800 mb-8 bg-amber-50 p-3.5 rounded-xl border border-amber-200 inline-block font-medium">
            ⚠ {next.statusNotice}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {next.items.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-3 flex flex-col justify-between shadow-xs hover:border-[#059669] hover:bg-neutral-100/50 transition-all"
              >
                <div className="space-y-2.5">
                  <span className="font-mono text-[10px] text-cyan-800 uppercase tracking-wider block font-semibold">
                    [{item.type}]
                  </span>
                  <h4 className="font-bold text-base text-neutral-900 font-sans">
                    {item.title}
                  </h4>
                  <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                    {item.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-200 font-mono text-[10px] text-neutral-500">
                  <span>UNIMPLEMENTED SPECIFICATION</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

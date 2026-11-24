import React from "react";
import {
  ProjectVerification,
  ProjectPerformance,
  ProjectSecurity,
} from "@/types/project-case-study";

interface VerificationMetricsProps {
  verification: ProjectVerification;
  performance?: ProjectPerformance;
  security?: ProjectSecurity;
}

export function VerificationMetrics({
  verification,
  performance,
  security,
}: VerificationMetricsProps) {
  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container space-y-16">
        {/* ============================================================== */}
        {/* 12 — VERIFICATION & TESTING EVIDENCE                           */}
        {/* ============================================================== */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              12 // VERIFICATION &amp; EMPIRICAL TESTING
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
            {verification.headline}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mt-3 mb-10">
            {verification.testSuiteSummary}
          </p>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-10">
            {verification.metrics.map((m, idx) => {
              const statusColors = {
                pass: "border-emerald-200 bg-emerald-50 text-emerald-700",
                fail: "border-rose-200 bg-rose-50 text-rose-700",
                partial: "border-amber-200 bg-amber-50 text-amber-800",
                audit: "border-cyan-200 bg-cyan-50 text-cyan-800",
              }[m.status];

              return (
                <div
                  key={idx}
                  className="p-6 rounded-2xl border border-neutral-200 bg-neutral-50 space-y-3 flex flex-col justify-between shadow-xs"
                >
                  <div className="space-y-1.5">
                    <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider block font-semibold">
                      {m.label}
                    </span>
                    <div className="text-3xl sm:text-4xl font-extrabold font-mono text-neutral-900 tracking-tight">
                      {m.value}
                    </div>
                  </div>

                  <p className="text-xs text-neutral-600 font-sans leading-relaxed pt-3 border-t border-neutral-200">
                    {m.context}
                  </p>

                  <div className="pt-2">
                    <span
                      className={`inline-block font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full border ${statusColors} font-medium`}
                    >
                      {m.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Audit Results Table / Cards */}
          {verification.auditResults.length > 0 && (
            <div className="space-y-4">
              <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block font-semibold">
                [ FORMAL AUDIT FINDINGS ]
              </span>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {verification.auditResults.map((audit, aIdx) => (
                  <div
                    key={aIdx}
                    className="p-5 sm:p-6 rounded-2xl bg-white border border-neutral-200 space-y-3 text-xs shadow-xs"
                  >
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-neutral-200 font-mono">
                      <span className="font-bold text-neutral-900 text-sm">
                        {audit.auditName}
                      </span>
                      <span className="text-emerald-700 font-semibold bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        {audit.scoreOrVerdict}
                      </span>
                    </div>

                    <p className="text-neutral-600 font-sans leading-relaxed">
                      {audit.details}
                    </p>

                    {audit.uncoveredFlaws && audit.uncoveredFlaws.length > 0 && (
                      <div className="pt-3 border-t border-neutral-200 space-y-1.5 font-mono text-[11px]">
                        <span className="text-rose-600 block font-semibold">
                          Defects Documented:
                        </span>
                        <ul className="list-disc list-inside text-neutral-600 space-y-1">
                          {audit.uncoveredFlaws.map((flaw, fIdx) => (
                            <li key={fIdx}>{flaw}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* ============================================================== */}
        {/* 13 — PERFORMANCE & BENCHMARKS (IF AVAILABLE)                   */}
        {/* ============================================================== */}
        {performance && (
          <div className="pt-14 border-t border-neutral-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-cyan-800 uppercase tracking-widest font-semibold border border-cyan-200 bg-cyan-50 px-2.5 py-0.5 rounded-full">
                13 // PERFORMANCE &amp; RESOURCE UTILIZATION
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans mb-3">
              Benchmarked Improvements
            </h3>
            <p className="text-sm text-neutral-600 font-sans leading-relaxed max-w-3xl mb-8">
              {performance.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {performance.benchmarks.map((bm, bIdx) => (
                <div
                  key={bIdx}
                  className="p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-3 font-mono text-xs shadow-xs"
                >
                  <span className="text-cyan-800 block font-bold text-xs">
                    {bm.metric}
                  </span>
                  <div className="flex items-baseline gap-3 pt-1">
                    <span className="text-rose-600 line-through text-sm">
                      {bm.before}
                    </span>
                    <span className="text-neutral-400 text-xs">→</span>
                    <span className="text-emerald-700 font-extrabold text-xl">
                      {bm.after}
                    </span>
                    <span className="text-neutral-500 text-[10px] ml-auto">
                      {bm.unit}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-600 font-sans pt-2 border-t border-neutral-200 leading-relaxed">
                    {bm.notes}
                  </p>
                </div>
              ))}
            </div>

            {performance.resourceFootprint && (
              <div className="space-y-3">
                <span className="font-mono text-xs text-neutral-500 uppercase tracking-wider block font-semibold">
                  [ RESOURCE FOOTPRINT ]
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 font-mono text-xs">
                  {performance.resourceFootprint.map((rf, rIdx) => (
                    <div
                      key={rIdx}
                      className="p-4 bg-white border border-neutral-200 rounded-xl space-y-1.5 shadow-xs"
                    >
                      <span className="text-neutral-900 font-bold block">
                        {rf.component}
                      </span>
                      <div className="flex items-center justify-between text-[11px] text-cyan-800 font-medium">
                        <span>RAM: {rf.memory}</span>
                        <span>CPU: {rf.cpuOrLatency}</span>
                      </div>
                      <p className="text-[10px] text-neutral-500 pt-2 border-t border-neutral-200 font-sans">
                        {rf.notes}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ============================================================== */}
        {/* 14 — SECURITY & SANDBOXING (IF AVAILABLE)                      */}
        {/* ============================================================== */}
        {security && (
          <div className="pt-14 border-t border-neutral-200">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
                14 // SECURITY &amp; PROCESS SANDBOXING
              </span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900 font-sans mb-3">
              Threat Model &amp; Permission Boundaries
            </h3>
            <p className="text-sm text-neutral-600 font-sans leading-relaxed max-w-3xl mb-8">
              {security.threatModel}
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs font-mono mb-6">
              <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3 shadow-xs">
                <span className="text-emerald-800 font-bold block text-xs uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
                  PERMITTED OPERATIONS (BOUNDED)
                </span>
                <ul className="space-y-2 text-neutral-800 font-sans text-xs">
                  {security.accessControls.allowed.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-emerald-700 font-mono font-bold">✓</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5 rounded-2xl bg-rose-50/70 border border-rose-200 space-y-3 shadow-xs">
                <span className="text-rose-800 font-bold block text-xs uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                  STRICTLY PROHIBITED ACTIONS
                </span>
                <ul className="space-y-2 text-neutral-800 font-sans text-xs">
                  {security.accessControls.disallowed.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-rose-600 font-mono font-bold">✕</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-xl text-xs font-mono text-neutral-600">
              <span className="text-[#059669] font-bold">
                Sandboxing Implementation:{" "}
              </span>
              <span className="text-neutral-800 font-medium">{security.sandboxingMechanism}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

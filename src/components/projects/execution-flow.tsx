import React from "react";
import { ProjectExecutionFlow } from "@/types/project-case-study";

interface ExecutionFlowProps {
  executionFlow: ProjectExecutionFlow;
}

export function ExecutionFlow({ executionFlow }: ExecutionFlowProps) {
  const example = executionFlow.concreteExample;

  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container">
        <div className="mb-10">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              06 // HOW IT WORKS · EXECUTION FLOW TRACE
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
            {executionFlow.title}
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mt-3">
            {executionFlow.description}
          </p>
        </div>

        {/* Concrete Example Container */}
        <div className="p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-8 shadow-xs">
          {/* User Input Callout */}
          <div className="p-5 bg-white border border-neutral-200 rounded-xl shadow-xs">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block mb-1.5 font-semibold">
              [ STIMULUS INPUT ]
            </span>
            <p className="font-mono text-xs sm:text-sm text-neutral-900 font-medium">
              {example.input}
            </p>
          </div>

          {/* Sequential Step Trace */}
          <div className="space-y-4">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block font-semibold">
              [ SUB-CYCLE EXECUTION PATH ]
            </span>

            <div className="space-y-4 relative before:absolute before:top-3 before:bottom-3 before:left-4 before:w-px before:bg-neutral-300">
              {example.steps.map((st, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-4 relative pl-1"
                >
                  <div className="w-7 h-7 rounded-full bg-white border-2 border-[#059669] flex items-center justify-center shrink-0 z-10 text-[10px] font-mono text-[#059669] font-bold shadow-xs">
                    {idx + 1}
                  </div>

                  <div className="flex-1 p-4 bg-white border border-neutral-200 rounded-xl space-y-2 hover:border-[#059669] hover:shadow-xs transition-all">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="font-mono text-xs font-bold text-neutral-900">
                        {st.phase}
                      </span>
                      <span className="font-mono text-[11px] text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full font-medium">
                        {st.subsystem}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                      {st.action}
                    </p>

                    <div className="text-[11px] font-mono text-neutral-500 pt-2 border-t border-neutral-200 flex items-center gap-2">
                      <span className="text-cyan-700 font-semibold">↳ State Mutation:</span>
                      <span className="text-neutral-800">{st.stateChange}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Output Callout */}
          <div className="p-5 bg-emerald-50/70 border-l-4 border-[#059669] rounded-r-xl border-y border-r border-emerald-200/80 shadow-xs">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-wider block mb-1.5 font-semibold">
              [ RESOLVED OUTPUT ]
            </span>
            <p className="font-sans text-xs sm:text-sm text-neutral-900 font-medium leading-relaxed">
              {example.output}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

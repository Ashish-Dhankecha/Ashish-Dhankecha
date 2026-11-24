"use client";

import React, { useState } from "react";
import {
  ProjectArchitecture,
  ArchitectureComponent,
  ClaimVerificationStatus,
} from "@/types/project-case-study";

interface InteractiveArchitectureProps {
  architecture: ProjectArchitecture;
}

function StatusBadge({ status }: { status: ClaimVerificationStatus }) {
  const styles: Record<ClaimVerificationStatus, { text: string; bg: string; border: string }> = {
    VERIFIED: {
      text: "text-emerald-700",
      bg: "bg-emerald-50",
      border: "border-emerald-200",
    },
    IMPLEMENTED: {
      text: "text-cyan-800",
      bg: "bg-cyan-50",
      border: "border-cyan-200",
    },
    EXPERIMENTAL: {
      text: "text-amber-800",
      bg: "bg-amber-50",
      border: "border-amber-200",
    },
    PARTIAL: {
      text: "text-yellow-800",
      bg: "bg-yellow-50",
      border: "border-yellow-200",
    },
    PLANNED: {
      text: "text-blue-800",
      bg: "bg-blue-50",
      border: "border-blue-200",
    },
    FAILED: {
      text: "text-rose-700",
      bg: "bg-rose-50",
      border: "border-rose-200",
    },
    DEPRECATED: {
      text: "text-neutral-600",
      bg: "bg-neutral-100",
      border: "border-neutral-200",
    },
  };

  const current = styles[status] || styles.IMPLEMENTED;

  return (
    <span
      className={`font-mono text-[10px] uppercase px-2.5 py-0.5 rounded-full border ${current.text} ${current.bg} ${current.border} font-medium`}
    >
      {status}
    </span>
  );
}

export function InteractiveArchitecture({
  architecture,
}: InteractiveArchitectureProps) {
  // Default to the first component of the first layer
  const firstComponent =
    architecture.layers[0]?.components[0] || null;
  const [selectedComponent, setSelectedComponent] =
    useState<ArchitectureComponent | null>(firstComponent);

  return (
    <section id="architecture" className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container">
        {/* Section Header */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-3">
            <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              05 // SYSTEM ARCHITECTURE &amp; SUBSYSTEM TOPOLOGY
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
            Stratified Architectural Layers
          </h2>
          <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-3xl mt-3">
            {architecture.overview} Click on any subsystem node below to inspect its operational mechanism,
            verified claim status, and engineering trade-offs.
          </p>
        </div>

        {/* Interactive Workspace Grid: Layers Diagram on Left/Top, Inspector on Right/Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Architecture Layers (Left 7 Cols) */}
          <div className="lg:col-span-7 space-y-4">
            {architecture.layers.map((layer) => (
              <div
                key={layer.layerId}
                className="p-5 sm:p-6 rounded-2xl bg-neutral-50 border border-neutral-200 space-y-4 shadow-xs"
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-3 border-b border-neutral-200">
                  <h3 className="font-mono text-xs font-bold text-[#059669] tracking-wider">
                    {layer.name}
                  </h3>
                  <span className="text-[11px] text-neutral-500 font-sans">
                    {layer.description}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 pt-1">
                  {layer.components.map((comp) => {
                    const isSelected = selectedComponent?.id === comp.id;
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => setSelectedComponent(comp)}
                        className={`text-left p-3 rounded-xl border transition-all text-xs font-mono flex flex-col justify-between gap-2.5 cursor-pointer ${
                          isSelected
                            ? "bg-emerald-50 border-[#059669] text-neutral-900 shadow-xs ring-1 ring-[#059669]"
                            : "bg-white border-neutral-200 hover:border-[#059669] hover:bg-neutral-100/60 text-neutral-700"
                        }`}
                      >
                        <div className="flex items-start justify-between gap-1">
                          <span className="font-bold text-neutral-900 truncate">
                            {comp.name}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-[10px]">
                          <StatusBadge status={comp.status} />
                          <span
                            className={`text-xs font-medium ${
                              isSelected
                                ? "text-[#059669]"
                                : "text-neutral-400"
                            }`}
                          >
                            {isSelected ? "● ACTIVE" : "INSPECT →"}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Subsystem Inspector Panel (Right 5 Cols - Sticky on Desktop) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="p-6 sm:p-7 rounded-2xl border border-neutral-200 shadow-lg relative overflow-hidden bg-white">
              {/* Subtle top indicator */}
              <div className="flex items-center justify-between gap-2 pb-3 mb-5 border-b border-neutral-200">
                <span className="font-mono text-[11px] text-[#059669] uppercase tracking-wider font-semibold">
                  [ SUBSYSTEM INSPECTOR ]
                </span>
                {selectedComponent && (
                  <StatusBadge status={selectedComponent.status} />
                )}
              </div>

              {selectedComponent ? (
                <div className="space-y-5">
                  <div>
                    <h4 className="text-xl font-bold text-neutral-900 font-sans">
                      {selectedComponent.name}
                    </h4>
                    <p className="text-xs font-mono text-[#059669] mt-1 font-medium">
                      Identifier: {selectedComponent.id}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] text-[#059669] uppercase tracking-wider block font-semibold">
                      CORE PURPOSE &amp; INVARIANT
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-700 font-sans leading-relaxed">
                      {selectedComponent.purpose}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-4 border-t border-neutral-200">
                    <span className="font-mono text-[10px] text-cyan-700 uppercase tracking-wider block font-semibold">
                      HOW IT WORKS IN CODE
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                      {selectedComponent.howItWorks}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-4 border-t border-neutral-200">
                    <span className="font-mono text-[10px] text-amber-800 uppercase tracking-wider block font-semibold">
                      ENGINEERING TRADE-OFF
                    </span>
                    <p className="text-xs sm:text-sm text-neutral-800 font-sans leading-relaxed italic bg-amber-50/50 p-3 rounded-xl border border-amber-200/60">
                      &ldquo;{selectedComponent.tradeoff}&rdquo;
                    </p>
                  </div>

                  {selectedComponent.keyFiles && selectedComponent.keyFiles.length > 0 && (
                    <div className="space-y-1.5 pt-4 border-t border-neutral-200">
                      <span className="font-mono text-[10px] text-neutral-500 uppercase tracking-wider block font-semibold">
                        REPOSITORY SOURCE REFERENCES
                      </span>
                      <div className="space-y-1.5">
                        {selectedComponent.keyFiles.map((file) => (
                          <div
                            key={file}
                            className="font-mono text-[11px] text-neutral-700 bg-neutral-50 px-3 py-1.5 rounded-lg border border-neutral-200 truncate"
                          >
                            {file}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div className="py-12 text-center text-xs font-mono text-neutral-400">
                  Select a subsystem node to inspect implementation details.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

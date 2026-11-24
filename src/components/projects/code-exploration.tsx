import React from "react";
import { ProjectCodeExploration } from "@/types/project-case-study";

interface CodeExplorationProps {
  exploration: ProjectCodeExploration;
}

export function CodeExploration({ exploration }: CodeExplorationProps) {
  return (
    <section className="py-16 md:py-24 border-b border-neutral-200 bg-white text-neutral-900">
      <div className="section-container">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
                19 // REPOSITORY CODE EXPLORATION
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-neutral-900 font-sans tracking-tight">
              Selected Implementation Snippets
            </h2>
            <p className="text-sm sm:text-base text-neutral-600 font-sans leading-relaxed max-w-2xl mt-3">
              Concise, representative snippets demonstrating architectural invariants, runtime guards, and
              first-principles engineering.
            </p>
          </div>

          {exploration.githubUrl && (
            <a
              href={exploration.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs px-5 py-2.5 rounded-full bg-neutral-100 hover:bg-neutral-200 border border-neutral-200 hover:border-[#059669] text-neutral-900 transition-all shrink-0 shadow-xs font-semibold"
            >
              <span>[VIEW FULL SOURCE ON GITHUB]</span>
              <span className="text-[#059669]">↗</span>
            </a>
          )}
        </div>

        <div className="space-y-8">
          {exploration.localSnippets.map((snippet, idx) => (
            <div
              key={idx}
              className="rounded-2xl overflow-hidden border border-neutral-200 bg-neutral-50 shadow-md"
            >
              {/* Snippet Header / macOS bar */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 px-6 py-4 bg-neutral-100/90 border-b border-neutral-200 font-mono text-xs">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 mr-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-neutral-900 font-bold">
                    {snippet.title}
                  </span>
                  <span className="text-neutral-300">·</span>
                  <span className="text-neutral-500 truncate max-w-xs sm:max-w-md">
                    {snippet.filename}
                  </span>
                </div>
                <span className="text-[10px] text-emerald-700 uppercase bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200 font-medium">
                  {snippet.language}
                </span>
              </div>

              {/* Code Content - Preserved dark monospace block for readability */}
              <div className="p-6 overflow-x-auto bg-[#070b09] font-mono text-xs sm:text-sm text-emerald-300/90 leading-relaxed selection:bg-emerald-500/30">
                <pre>
                  <code>{snippet.code}</code>
                </pre>
              </div>

              {/* Explanation Footer */}
              <div className="px-6 py-4 bg-white border-t border-neutral-200 text-xs text-neutral-700 font-sans leading-relaxed">
                <strong className="text-neutral-900 font-semibold">Why this matters: </strong>
                {snippet.explanation}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

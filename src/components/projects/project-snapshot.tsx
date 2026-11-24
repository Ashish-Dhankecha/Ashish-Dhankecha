import React from "react";
import { ProjectSnapshotData } from "@/types/project-case-study";

interface ProjectSnapshotProps {
  snapshot: ProjectSnapshotData;
}

export function ProjectSnapshot({ snapshot }: ProjectSnapshotProps) {
  return (
    <section className="py-12 border-b border-neutral-200 bg-white text-neutral-900 font-sans">
      <div className="section-container">
        <div className="flex items-center gap-2 mb-6">
          <span className="font-mono text-xs text-[#059669] uppercase tracking-widest font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
            02 // TECHNICAL SNAPSHOT &amp; SPECIFICATION
          </span>
        </div>

        <div className="grid grid-cols-1 min-[360px]:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 p-6 sm:p-8 rounded-2xl bg-neutral-50 border border-neutral-200 shadow-sm font-mono text-xs">
          <div className="space-y-1.5">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ SYSTEM TYPE ]
            </span>
            <p className="text-neutral-900 font-semibold text-sm">
              {snapshot.type}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ INCEPTION DATE ]
            </span>
            <p className="text-neutral-900 font-semibold text-sm">
              {snapshot.started}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ PRIMARY LANGUAGE ]
            </span>
            <p className="text-neutral-900 font-semibold text-sm">
              {snapshot.primaryLanguage}
            </p>
          </div>

          <div className="space-y-1.5">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ SCALE &amp; FOOTPRINT ]
            </span>
            <p className="text-neutral-900 font-semibold text-sm">
              {snapshot.scale}
            </p>
          </div>

          <div className="col-span-1 min-[360px]:col-span-2 md:col-span-2 space-y-1.5 pt-4 border-t border-neutral-200">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ DOMAIN &amp; PARADIGM ]
            </span>
            <p className="text-neutral-700 text-xs font-sans leading-relaxed">
              {snapshot.domain}
            </p>
          </div>

          <div className="col-span-1 min-[360px]:col-span-2 md:col-span-2 space-y-1.5 pt-4 border-t border-neutral-200">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ ARCHITECTURE STYLE ]
            </span>
            <p className="text-neutral-700 text-xs font-sans leading-relaxed">
              {snapshot.architectureStyle}
            </p>
          </div>

          <div className="col-span-1 min-[360px]:col-span-2 md:col-span-4 space-y-3 pt-4 border-t border-neutral-200">
            <span className="text-[#059669] text-[10px] uppercase block tracking-wider font-semibold">
              [ CORE TECHNOLOGIES &amp; LIBRARIES ]
            </span>
            <div className="flex flex-wrap gap-2 pt-1 font-mono text-xs">
              {snapshot.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white border border-neutral-200 text-neutral-700 hover:border-[#059669] hover:text-[#059669] transition-colors shadow-xs"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

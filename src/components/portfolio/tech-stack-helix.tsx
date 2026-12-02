"use client";

import React, { useState } from "react";
import {
  siPython,
  siTypescript,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siPytorch,
  siNodedotjs,
  siFastapi,
  siPostgresql,
  siSqlite,
  siDocker,
  siLinux,
  siGit,
  siGithub,
  siRust,
  siCplusplus,
  siRedis,
  siGraphql,
  siPrisma,
  siVercel,
  siJavascript,
  siHtml5,
  siCss,
  siUv,
  siPydantic,
  siHuggingface,
  siOllama,
  siPnpm,
  siAnthropic,
  siGooglegemini,
  siFastify,
  siExpress,
  siNginx,
  siUbuntu,
  siArchlinux,
  siGnubash,
  siPytest,
  siEslint,
  siPrettier,
  siCloudflare,
} from "simple-icons";
import { STRAND_A, STRAND_B, StackItem } from "@/data/portfolio";

interface HelixColumn {
  item: StackItem;
  strand: "A" | "B";
  colIndex: number;
}

const ICON_MAP: Record<string, { path: string; title: string } | undefined> = {
  siPython,
  siTypescript,
  siNextdotjs,
  siReact,
  siTailwindcss,
  siPytorch,
  siNodedotjs,
  siFastapi,
  siPostgresql,
  siSqlite,
  siDocker,
  siLinux,
  siGit,
  siGithub,
  siRust,
  siCplusplus,
  siRedis,
  siGraphql,
  siPrisma,
  siVercel,
  siJavascript,
  siHtml5,
  siCss,
  siUv,
  siPydantic,
  siHuggingface,
  siOllama,
  siPnpm,
  siAnthropic,
  siGooglegemini,
  siFastify,
  siExpress,
  siNginx,
  siUbuntu,
  siArchlinux,
  siGnubash,
  siPytest,
  siEslint,
  siPrettier,
  siCloudflare,
};

// Interleave STRAND_A and STRAND_B as 101010... / 010101... (1 logo per column)
const ONE_CYCLE_COLUMNS: HelixColumn[] = Array.from(
  { length: STRAND_A.length + STRAND_B.length },
  (_, colIndex) => {
    const isStrandA = colIndex % 2 === 0;
    const item = isStrandA
      ? STRAND_A[Math.floor(colIndex / 2)]
      : STRAND_B[Math.floor(colIndex / 2)];
    return {
      item,
      strand: isStrandA ? "A" : "B",
      colIndex,
    };
  }
);

// Duplicate twice for seamless 60s horizontal marquee
const MARQUEE_COLUMNS: HelixColumn[] = [
  ...ONE_CYCLE_COLUMNS,
  ...ONE_CYCLE_COLUMNS,
];

export function TechStackHelix() {
  const [paused, setPaused] = useState(false);
  const [activeName, setActiveName] = useState<string | null>(null);

  return (
    <section
      id="stack"
      aria-label="Technical Stack"
      className="scroll-mt-24 relative w-full overflow-hidden py-16 sm:py-24"
    >
      {/* Full-bleed 3D DNA Double-Helix Logo Stream (no outer box, no heading, no filter pills) */}
      <div
        className={`relative flex h-[280px] w-full items-center sm:h-[380px] ${
          paused ? "dna-stream-paused" : ""
        }`}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => {
          setPaused(false);
          setActiveName(null);
        }}
      >
        <div className="dna-marquee-track flex w-max items-center">
          {MARQUEE_COLUMNS.map((col, idx) => {
            const iconData = ICON_MAP[col.item.iconKey];
            if (!iconData) return null;

            // 1.0s step delay per column + 180deg (5s) counter-phase for Strand B
            const delaySeconds = -(
              col.colIndex * 1.0 +
              (col.strand === "B" ? 5.0 : 0)
            );

            return (
              <div
                key={`${col.strand}-${col.item.name}-${idx}`}
                className="relative flex w-16 shrink-0 items-center justify-center sm:w-24"
              >
                <button
                  type="button"
                  aria-label={col.item.name}
                  onMouseEnter={() => setActiveName(col.item.name)}
                  onFocus={() => {
                    setPaused(true);
                    setActiveName(col.item.name);
                  }}
                  onBlur={() => {
                    setPaused(false);
                    setActiveName(null);
                  }}
                  onClick={() =>
                    setActiveName((prev) =>
                      prev === col.item.name ? null : col.item.name
                    )
                  }
                  className="dna-helix-node flex items-center justify-center text-zinc-300 transition-colors hover:text-[#10b981] focus:outline-none"
                  style={{
                    animationDelay: `${delaySeconds}s`,
                  }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-12 w-12 fill-current sm:h-16 sm:w-16"
                    aria-hidden="true"
                  >
                    <path d={iconData.path} />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiet label below showing hovered or tapped logo name */}
      <div className="mt-2 flex h-6 items-center justify-center">
        <p
          aria-live="polite"
          className={`font-mono text-xs font-medium tracking-wider transition-opacity duration-150 ${
            activeName ? "text-zinc-200 opacity-100" : "text-zinc-600 opacity-0"
          }`}
        >
          {activeName || "—"}
        </p>
      </div>
    </section>
  );
}

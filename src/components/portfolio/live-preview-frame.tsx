"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { PortfolioProject } from "@/data/portfolio";

interface LivePreviewFrameProps {
  project: PortfolioProject;
}

export function LivePreviewFrame({ project }: LivePreviewFrameProps) {
  const displayHost = project.liveUrl
    ? project.liveUrl.startsWith("/")
      ? `ashishdhankecha.com${project.liveUrl}`
      : project.liveUrl.replace(/^https?:\/\//, "")
    : project.repoUrl
      ? project.repoUrl.replace(/^https?:\/\//, "")
      : project.id;

  return (
    <div className="neu-inset overflow-hidden rounded-2xl transition-all duration-200">
      {/* Minimal Browser Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#12141a] px-3.5 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
          <span className="h-2 w-2 rounded-full bg-zinc-700" />
        </div>
        <span className="truncate px-3 font-mono text-[10px] text-zinc-400">
          {displayHost}
        </span>
        <ArrowUpRight
          className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10b981]"
          aria-hidden="true"
        />
      </div>

      {/* Product Screenshot Preview (16:10) */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0b0e]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.previewImage}
          alt={`${project.title} live interface preview`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    </div>
  );
}

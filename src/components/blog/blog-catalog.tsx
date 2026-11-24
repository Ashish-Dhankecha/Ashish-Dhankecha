"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { LabPiece, LabPieceSummary, LabMetrics } from "@/types/lab";

interface Props {
  initialPieces: (LabPiece | LabPieceSummary)[];
  metrics: LabMetrics;
}

export function BlogCatalog({ initialPieces }: Props) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Derive all unique category groups
  const categories = useMemo(() => {
    const set = new Set<string>();
    initialPieces.forEach((p) => {
      if (p.category_group) set.add(p.category_group);
    });
    return ["All", ...Array.from(set)];
  }, [initialPieces]);

  // Filter pieces by search and category
  const filteredPieces = useMemo(() => {
    return initialPieces.filter((piece) => {
      // Category filter
      if (selectedCategory !== "All" && piece.category_group !== selectedCategory) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const inTitle = piece.title.toLowerCase().includes(q);
        const inSummary = piece.one_line_summary.toLowerCase().includes(q);
        const inTopics = piece.topics.some((t) => t.toLowerCase().includes(q));
        const inProject = piece.project.toLowerCase().includes(q);
        const inType = piece.content_type_display.toLowerCase().includes(q);
        return inTitle || inSummary || inTopics || inProject || inType;
      }
      return true;
    });
  }, [initialPieces, selectedCategory, searchQuery]);

  return (
    <div className="space-y-10">
      {/* Search and Filters Bar */}
      <div className="space-y-4">
        {/* Search Input Box */}
        <div className="relative max-w-2xl">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles by title, keyword, failure mode, or tech..."
            className="w-full px-4 py-3 sm:py-3.5 pl-11 rounded-2xl bg-white border border-neutral-300 hover:border-neutral-400 focus:border-[#059669] text-neutral-900 text-sm outline-none transition-all placeholder:text-neutral-400 font-sans shadow-sm"
          />
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 font-mono text-sm">
            🔍
          </span>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-neutral-500 hover:text-neutral-900 p-1 cursor-pointer"
            >
              CLEAR ✕
            </button>
          )}
        </div>

        {/* Category Pills Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-1 font-mono text-xs">
          {categories.map((cat) => {
            const count =
              cat === "All"
                ? initialPieces.length
                : initialPieces.filter((p) => p.category_group === cat).length;
            const isSelected = selectedCategory === cat;

            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 sm:px-3.5 py-1.5 rounded-full text-xs transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? "bg-neutral-900 text-white font-semibold shadow-xs"
                    : "bg-neutral-100 border border-neutral-200 text-neutral-600 hover:text-neutral-900 hover:border-neutral-300"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${
                    isSelected
                      ? "bg-neutral-800 text-neutral-200"
                      : "bg-neutral-200 text-neutral-600"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Header Count */}
      <div className="flex items-center justify-between text-xs font-mono text-neutral-500 border-b border-neutral-200 pb-3">
        <span>
          SHOWING{" "}
          <strong className="text-[#059669] font-bold">
            {filteredPieces.length}
          </strong>{" "}
          OF {initialPieces.length} ARTICLES
        </span>
        {selectedCategory !== "All" && (
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="hover:text-neutral-900 transition-colors cursor-pointer text-[#059669] font-semibold"
          >
            Reset Filters ✕
          </button>
        )}
      </div>

      {/* Articles Grid */}
      {filteredPieces.length === 0 ? (
        <div className="p-12 text-center rounded-2xl bg-neutral-50 border border-neutral-200 text-neutral-500 font-mono text-xs space-y-4">
          <p>NO ARTICLES MATCH YOUR CURRENT SEARCH OR CATEGORY FILTER.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("All");
              setSearchQuery("");
            }}
            className="px-5 py-2 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-semibold text-xs transition-all shadow-xs cursor-pointer"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {filteredPieces.map((piece) => (
            <article
              key={piece.slug}
              className="bg-white p-6 sm:p-7 rounded-2xl border border-neutral-200 shadow-md flex flex-col justify-between hover:border-neutral-300 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
            >
              <div>
                {/* Meta Top Line: Category Badge + Reading Time + Date */}
                <div className="flex items-center justify-between gap-2 mb-3 font-mono text-[11px]">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#059669]/10 border border-[#059669]/30 text-[#059669] text-[10px] uppercase font-semibold">
                      {piece.content_type_display}
                    </span>
                    <span className="text-neutral-300">•</span>
                    <span className="text-neutral-500 font-mono text-[10px]">
                      {"raw_body" in piece && typeof piece.raw_body === "string"
                        ? Math.max(1, Math.ceil(piece.raw_body.split(/\s+/).length / 200))
                        : 3}{" "}
                      min read
                    </span>
                  </div>
                  <span className="text-neutral-500 text-[10px]">
                    {piece.date}
                  </span>
                </div>

                {/* Article Title */}
                <h3 className="text-lg sm:text-xl font-bold text-neutral-900 font-sans group-hover:text-[#059669] transition-colors leading-snug mb-2.5">
                  <Link href={`/blog/${piece.slug}`} className="hover:underline">
                    {piece.title}
                  </Link>
                </h3>

                {/* Excerpt */}
                <p className="text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed line-clamp-3 mb-5">
                  {piece.one_line_summary}
                </p>
              </div>

              <div>
                {/* Topic Tags */}
                <div className="flex flex-wrap gap-1.5 mb-4 font-mono">
                  {piece.topics.slice(0, 3).map((topic) => (
                    <span
                      key={topic}
                      className="px-2 py-0.5 rounded-md text-[10px] bg-neutral-100 border border-neutral-200 text-neutral-600"
                    >
                      #{topic}
                    </span>
                  ))}
                </div>

                {/* Read Link */}
                <div className="pt-3 border-t border-neutral-200 flex items-center justify-between font-mono text-xs">
                  <span className="text-[10px] text-neutral-500 uppercase">
                    {piece.project}
                  </span>
                  <Link
                    href={`/blog/${piece.slug}`}
                    className="inline-flex items-center gap-1.5 text-[#059669] hover:text-[#047857] group-hover:translate-x-1 font-semibold transition-all"
                  >
                    <span>Read Article</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

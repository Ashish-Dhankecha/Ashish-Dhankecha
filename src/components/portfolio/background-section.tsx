"use client";

import React, { useState } from "react";
import { ArrowUpRight, GraduationCap, Compass, Terminal, Users } from "lucide-react";
import { PERSON } from "@/data/portfolio";

type MobileTab = "education" | "leadership" | "practice";

export function BackgroundSection() {
  const [mobileTab, setMobileTab] = useState<MobileTab>("education");

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
          - Background &amp; Credentials
        </p>
        <h2
          id="credentials-heading"
          className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
        >
          Foundations &amp; engineering direction
        </h2>
      </div>

      {/* Mobile (< md): Compact 3-Tab Switcher */}
      <div className="md:hidden">
        <div
          role="tablist"
          aria-label="Background categories"
          className="neu-inset grid grid-cols-3 gap-2 rounded-2xl p-1.5"
        >
          {[
            { id: "education", label: "Education" },
            { id: "leadership", label: "Community" },
            { id: "practice", label: "Practice" },
          ].map((tab) => {
            const active = mobileTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setMobileTab(tab.id as MobileTab)}
                className={
                  active
                    ? "clay-pill-accent rounded-xl py-2 font-mono text-xs font-medium text-white"
                    : "rounded-xl py-2 font-mono text-xs text-zinc-400"
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4">
          {mobileTab === "education" && (
            <div className="spatial-glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                  - Education
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {PERSON.education.timeline}
                </span>
              </div>
              <h3 className="mt-3 font-sans text-xl font-bold text-zinc-50">
                {PERSON.education.degree}
              </h3>
              <p className="mt-1 text-sm text-zinc-300">
                {PERSON.education.institution}
              </p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {PERSON.education.focus.map((item) => (
                  <span
                    key={item}
                    className="clay-pill rounded-full px-3 py-1 font-mono text-[11px] text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          {mobileTab === "leadership" && (
            <div className="spatial-glass rounded-3xl p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                  - Volunteering &amp; Open-Source
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  {PERSON.volunteering.startDate}
                </span>
              </div>
              <h3 className="mt-3 font-sans text-xl font-bold text-zinc-50">
                {PERSON.volunteering.role}
              </h3>
              <p className="mt-1 font-mono text-xs text-zinc-400">
                {PERSON.volunteering.org}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                {PERSON.volunteering.summary}
              </p>
              <a
                href={PERSON.volunteering.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-pill mt-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-200"
              >
                <span>Verify on GitHub</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          )}

          {mobileTab === "practice" && (
            <div className="spatial-glass rounded-3xl p-6 space-y-5">
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                  - Engineering Practice
                </span>
                <h3 className="mt-2 font-sans text-xl font-bold text-zinc-50">
                  {PERSON.practiceTitle}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {PERSON.practiceSummary}. Delivering production web software
                  and local-first AI runtimes with measurable reliability.
                </p>
              </div>
              <div className="border-t border-white/10 pt-4">
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                  - Engineering Direction
                </span>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Focused on deterministic state machines, sub-7B quantized
                  local SLMs, and AST-enforced architectural boundaries that
                  stay maintainable over decades.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Desktop & Tablet (md+): Full Bento Grid */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-6">
        {/* Education (7 cols) */}
        <article className="spatial-glass md:col-span-7 flex flex-col justify-between rounded-3xl p-7">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Education</span>
              </span>
              <span className="clay-pill rounded-full px-3 py-1 font-mono text-[11px] font-medium text-zinc-200">
                {PERSON.education.timeline}
              </span>
            </div>

            <h3 className="mt-5 font-sans text-2xl font-bold text-zinc-50">
              {PERSON.education.degree}
            </h3>
            <p className="mt-1 text-sm text-zinc-300">
              {PERSON.education.institution}
            </p>
            <p className="mt-0.5 font-mono text-xs text-zinc-500">
              {PERSON.education.location}
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-500">
              Core Coursework
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {PERSON.education.focus.map((item) => (
                <span
                  key={item}
                  className="clay-pill rounded-full px-3 py-1 font-mono text-[11px] text-zinc-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </article>

        {/* Volunteering / Leadership (5 cols) */}
        <article className="spatial-glass md:col-span-5 flex flex-col justify-between rounded-3xl p-7">
          <div>
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Volunteering &amp; Community</span>
              </span>
              <span className="font-mono text-[11px] text-zinc-400">
                {PERSON.volunteering.startDate}
              </span>
            </div>

            <h3 className="mt-5 font-sans text-xl font-bold text-zinc-50">
              {PERSON.volunteering.role}
            </h3>
            <p className="mt-1 font-mono text-xs text-zinc-400">
              {PERSON.volunteering.org}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              {PERSON.volunteering.summary}
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <a
              href={PERSON.volunteering.verificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="clay-pill inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium text-zinc-200"
            >
              <span>Verify Contributions</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
            </a>
          </div>
        </article>

        {/* Engineering Practice (5 cols) */}
        <article className="spatial-glass md:col-span-5 rounded-3xl p-7">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
            <Terminal className="h-4 w-4" aria-hidden="true" />
            <span>Engineering Practice</span>
          </span>
          <h3 className="mt-4 font-sans text-xl font-bold text-zinc-50">
            {PERSON.practiceTitle}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            {PERSON.practiceSummary}. Every client and open-source build is
            shipped with strict TypeScript or Python typing, automated checks,
            and clean operational handoff.
          </p>
        </article>

        {/* Engineering Direction (7 cols) */}
        <article className="spatial-glass md:col-span-7 rounded-3xl p-7">
          <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-[#10b981]">
            <Compass className="h-4 w-4" aria-hidden="true" />
            <span>Engineering Direction</span>
          </span>
          <h3 className="mt-4 font-sans text-xl font-bold text-zinc-50">
            Local-first AI &amp; verifiable software systems
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-300">
            Focused on the boundary where language models meet deterministic
            systems: quantized local SLMs, SQLite property graphs, sandboxed
            tool execution, and AST invariant checks that catch architectural
            drift before runtime.
          </p>
        </article>
      </div>
    </section>
  );
}

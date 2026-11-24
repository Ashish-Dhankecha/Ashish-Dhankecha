"use client";

import React from "react";

const PRINCIPLES = [
  {
    num: "01",
    title: "Evaluate before you celebrate",
    desc: "A demo that works once is a hypothesis, not a result. Every system I ship comes with an eval harness and invariant verifiers.",
  },
  {
    num: "02",
    title: "Small models, sharp problems",
    desc: "Reach for giant cloud models last. Sub-2B and 7B quantized SLMs run locally with zero latency, zero vendor lock-in, and full sovereign data privacy.",
  },
  {
    num: "03",
    title: "Agents need guardrails",
    desc: "Autonomy is earned. Tool access, sandboxes, memory gatekeepers, and stop conditions are part of the architecture, not an afterthought.",
  },
  {
    num: "04",
    title: "Write it down",
    desc: "Experiments without notes are just expensive random walks. Exhaustive lab notebooks and post-mortems are part of the pipeline.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-200 bg-white text-neutral-900"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow and Heading in Labs theme */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#059669]/30 bg-[#059669]/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            01 — About
          </span>

          <h2
            id="about-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900"
          >
            The person behind the systems
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />
        </div>

        {/* 2-Column Split: Narrative on Left, Principles on Right */}
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
          {/* Left Column: Human narrative */}
          <div className="space-y-6">
            <div className="space-y-5 text-base sm:text-lg leading-relaxed text-neutral-700 font-sans">
              <p>
                I&apos;m an AI developer and systems builder focused on{" "}
                <strong className="font-semibold text-neutral-900">
                  cognitive runtimes and autonomous agent architectures
                </strong>{" "}
                — the layer where models stop being prompt wrappers and start operating with stateful memory, tool sandboxes, and mathematical truth boundaries.
              </p>
              <p>
                Lately that means{" "}
                <strong className="font-semibold text-neutral-900">
                  sovereign local inference
                </strong>{" "}
                — episodic memory management units, tool-using agents with strict token budgets, and verification invariants that keep them honest. I care about the unglamorous parts: package cycle elimination, failure modes, latency budgets, and what happens when the model hallucinates.
              </p>
              <p>
                When I&apos;m not building, I write post-mortems and lab notes on what I learned — because{" "}
                <strong className="font-semibold text-neutral-900">
                  explaining a system is the fastest way to find its gaps
                </strong>
                .
              </p>
            </div>

            {/* Signature Block */}
            <div className="mt-8 border-t border-neutral-200 pt-6">
              <p className="font-serif text-2xl font-bold text-neutral-900 italic tracking-wide">
                Ashish Dhankecha
              </p>
              <p className="mt-1 font-mono text-xs tracking-wider text-neutral-500 uppercase">
                AI Developer &amp; Systems Builder · SSASIT Surat
              </p>
            </div>
          </div>

          {/* Right Column: How I Operate Principles */}
          <div>
            <h3 className="mb-6 font-mono text-xs font-bold text-neutral-500 uppercase tracking-widest">
              HOW I OPERATE
            </h3>
            <div className="space-y-4">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.num}
                  className="group flex gap-4 rounded-2xl border border-neutral-200 bg-neutral-50/80 p-5 hover:border-neutral-300 hover:bg-neutral-100/90 shadow-xs transition-all duration-200"
                >
                  <span
                    className="font-mono text-2xl font-extrabold text-[#059669] select-none"
                    aria-hidden="true"
                  >
                    {item.num}
                  </span>
                  <div>
                    <h4 className="font-sans font-bold text-neutral-900 text-base">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-sm leading-relaxed text-neutral-600 font-sans">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

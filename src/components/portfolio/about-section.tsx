import React from "react";

const CREED_ITEMS = [
  {
    condition: "When a project requires a technology I don't know,",
    action: "I learn it.",
  },
  {
    condition: "When an approach fails,",
    action: "I investigate why.",
  },
  {
    condition: "When the obvious solution isn't enough,",
    action: "I find another way.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-me-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
          - About Me
        </p>
        <h2
          id="about-me-heading"
          className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
        >
          The person behind the systems
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Column: Narrative (7 cols) */}
        <div className="spatial-glass lg:col-span-7 flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div className="space-y-4">
            <p className="font-sans text-xl font-bold leading-snug text-zinc-50 sm:text-2xl">
              I am an AI Developer &amp; Systems Builder based in Gujarat,
              India. I build cognitive runtimes, autonomous agent swarms, and
              software from first principles.
            </p>

            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              Rather than treating large language models as black-box magic or
              building superficial wrappers, my interest is in the systems
              around the intelligence: deterministic execution kernels,
              structured episodic memory, tool sandboxes, and behavioral
              invariant verifiers.
            </p>

            <p className="text-sm leading-relaxed text-zinc-300 sm:text-base">
              Currently pursuing Computer Engineering at SSASIT, Surat. I treat
              every project as an empirical engineering inquiry: measuring turn
              latencies, finding failure modes, and eliminating vacuous
              successes.
            </p>
          </div>

          <div className="mt-6 border-t border-white/10 pt-4">
            <span className="clay-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 font-mono text-xs font-semibold text-zinc-100">
              <span
                className="h-2 w-2 rounded-full bg-[#10b981]"
                aria-hidden="true"
              />
              <span>I WILL MAKE IT HAPPEN. No matter what.</span>
            </span>
          </div>
        </div>

        {/* Right Column: The Core Creed (5 cols) */}
        <div className="spatial-glass lg:col-span-5 flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
                ◆ The Core Creed
              </span>
              <span className="font-mono text-[11px] text-zinc-500">
                PRINCIPLES
              </span>
            </div>

            <div className="mt-5 space-y-3">
              {CREED_ITEMS.map((item) => (
                <div
                  key={item.action}
                  className="neu-inset rounded-2xl p-4 font-mono text-xs leading-relaxed"
                >
                  <p className="text-zinc-400">{item.condition}</p>
                  <p className="mt-1 font-semibold text-zinc-100">
                    <span className="text-[#10b981] mr-1.5">-&gt;</span>
                    {item.action}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <p className="mt-5 font-mono text-[11px] text-zinc-500">
            I don&apos;t restrict myself to one stack.
          </p>
        </div>
      </div>
    </section>
  );
}

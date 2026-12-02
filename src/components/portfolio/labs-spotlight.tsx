import React from "react";
import { ArrowUpRight, FlaskConical } from "lucide-react";
import { PERSON } from "@/data/portfolio";

const LAB_HIGHLIGHTS = [
  "62+ verified engineering notes, ADRs & post-mortems",
  "Verbatim reproduction commands & invariant audits",
  "Deep dives across ÆON, Leo, and VANI",
];

export function LabsSpotlight() {
  return (
    <section
      id="labs"
      aria-labelledby="labs-spotlight-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 pb-12 sm:px-6 sm:pb-16"
    >
      <article className="group spatial-glass relative grid grid-cols-1 gap-7 rounded-3xl p-6 transition-transform duration-200 hover:-translate-y-0.5 sm:p-8 lg:grid-cols-12 lg:items-center cursor-pointer">
        <a
          href={PERSON.contact.labs}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit Ashish Labs"
          className="absolute inset-0 z-10 rounded-3xl"
        />

        {/* Left on Desktop / Second on Mobile: Editorial Hook & CTA (7 cols) */}
        <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
              <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Ashish Labs · Empirical AI &amp; Systems</span>
            </div>

            <h2
              id="labs-spotlight-heading"
              className="mt-3 font-sans text-2xl font-bold tracking-tight text-zinc-50 transition-colors group-hover:text-[#10b981] sm:text-3xl"
            >
              Where every claim is tested, benchmarked, and documented.
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Before anything else, explore the live research lab — real latency
              benchmarks, failure post-mortems, and reproducible experiments from
              building sovereign AI systems from first principles.
            </p>

            <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {LAB_HIGHLIGHTS.map((item) => (
                <li
                  key={item}
                  className="neu-inset rounded-2xl px-3.5 py-2.5 font-mono text-[11px] leading-relaxed text-zinc-200"
                >
                  <span className="text-[#10b981] font-semibold mr-1.5">
                    -&gt;
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="clay-pill-accent inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-medium text-white sm:text-sm">
              <span>Explore Ashish Labs</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>

            <span className="font-mono text-xs text-zinc-400">
              lab.ashishdhankecha.com
            </span>
          </div>
        </div>

        {/* Right on Desktop / First on Mobile: Live Lab Screenshot Preview (5 cols) */}
        <div className="order-1 lg:order-2 lg:col-span-5">
          <div className="neu-inset overflow-hidden rounded-2xl">
            <div className="flex items-center justify-between border-b border-white/10 bg-[#12141a] px-3.5 py-2">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
                <span className="h-2 w-2 rounded-full bg-zinc-700" />
              </div>
              <span className="truncate px-3 font-mono text-[10px] text-zinc-400">
                lab.ashishdhankecha.com
              </span>
              <ArrowUpRight
                className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10b981]"
                aria-hidden="true"
              />
            </div>

            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0a0b0e]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/previews/lab.png"
                alt="Ashish Labs live interface preview"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}

"use client";

import React from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { CLIENT_SERVICES } from "@/data/portfolio";

interface ServicesSectionProps {
  onInquire: (subject: string, category: string) => void;
}

const COMMITMENTS = [
  "Direct engineering ownership from architecture to deployment",
  "Type-safe codebases with automated checks and clean documentation",
  "Measured performance and transparent weekly milestones",
];

// Opaque alternating clay surfaces so sticky stacked cards never bleed text through
const CARD_SURFACES = ["#e5e7eb", "#dcdee2", "#e0e2e6"] as const;

export function ServicesSection({ onInquire }: ServicesSectionProps) {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
        {/* Sticky Left Anchor Panel */}
        <div className="lg:sticky lg:top-28 lg:col-span-5">
          <div className="spatial-glass rounded-3xl p-6 sm:p-8">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#059669]">
              - How I Work With Clients
            </p>

            <h2
              id="services-heading"
              className="mt-3 font-sans text-3xl font-bold leading-tight tracking-tight text-[#24272c] sm:text-4xl"
            >
              Scoped systems.
              <br />
              Built to ship.
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#4b5563]">
              Whether you need a production Next.js application, a private local
              AI workflow, or an architecture audit, every engagement is scoped
              with clear deliverables and zero hand-waving.
            </p>

            <ul className="mt-6 space-y-3 border-t border-[#adb1b9]/45 pt-5">
              {COMMITMENTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#24272c] sm:text-sm"
                >
                  <span className="mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#059669]/15 text-[#059669]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7">
              <a
                href="#contact"
                className="clay-pill-accent inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-medium text-white"
              >
                <span>Discuss a Project</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        {/* Right Sticky Stacking Cards (01-06) */}
        <div className="lg:col-span-7 flex flex-col gap-5">
          {CLIENT_SERVICES.map((service, idx) => {
            const bgColor = CARD_SURFACES[idx % CARD_SURFACES.length];
            const topOffset = 96 + idx * 14;

            return (
              <article
                key={service.index}
                style={{
                  backgroundColor: bgColor,
                  top: `${topOffset}px`,
                }}
                className="lg:sticky rounded-3xl border border-white/60 p-6 shadow-[10px_10px_22px_rgba(173,177,185,0.74),-10px_-10px_22px_rgba(255,255,255,0.92)] sm:p-7"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#059669]">
                    - {service.category}
                  </span>
                  <span className="font-mono text-xs font-semibold text-[#656a73]">
                    {service.index}
                  </span>
                </div>

                <h3 className="mt-3 font-sans text-xl font-bold text-[#24272c] sm:text-2xl">
                  {service.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">
                  {service.tagline}
                </p>

                {/* Deliverables & Inquire Footer */}
                <div className="mt-5 flex flex-col gap-4 border-t border-[#adb1b9]/45 pt-4 sm:flex-row sm:items-end sm:justify-between">
                  <ul className="space-y-1.5">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2 font-mono text-xs text-[#24272c]"
                      >
                        <span className="font-bold text-[#059669]" aria-hidden="true">
                          -
                        </span>
                        <span>{deliverable}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    type="button"
                    onClick={() => onInquire(service.subject, service.category)}
                    className="clay-pill shrink-0 self-start sm:self-end inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-medium text-[#24272c]"
                  >
                    <span>Inquire</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#059669]" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

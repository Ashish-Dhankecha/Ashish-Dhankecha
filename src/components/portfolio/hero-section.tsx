import React from "react";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { siGithub } from "simple-icons";
import { PERSON } from "@/data/portfolio";

export function HeroSection() {
  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Main Card (8 cols) */}
        <div className="spatial-glass lg:col-span-8 flex flex-col justify-between rounded-3xl p-6 sm:p-9">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
              - {PERSON.brandName} · Systems &amp; AI Engineering
            </p>

            <h1 className="mt-4 font-sans text-3xl font-bold tracking-tight text-zinc-50 sm:text-5xl sm:leading-[1.08]">
              {PERSON.headline}
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              {PERSON.bio}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#contact"
                className="clay-pill-accent inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-medium text-white sm:text-sm"
              >
                <span>Start a Project</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#work"
                className="clay-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 font-mono text-xs font-medium text-zinc-100 sm:text-sm"
              >
                <span>Inspect Work</span>
                <ArrowDownRight className="h-4 w-4 text-[#10b981]" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Bottom Divider Row */}
          <div className="mt-9 flex flex-col gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col items-start gap-2">
              <span className="clay-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 font-mono text-[11px] font-medium text-zinc-200">
                <span className="font-bold text-[#10b981]" aria-hidden="true">
                  -
                </span>
                <span>{PERSON.statusBadge}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400 pl-1">
                <MapPin className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
                <span>{PERSON.location}</span>
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              <a
                href={PERSON.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="clay-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 hover:text-[#10b981]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d={siGithub.path} />
                </svg>
              </a>

              <a
                href={PERSON.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="clay-pill inline-flex h-10 w-10 items-center justify-center rounded-full text-zinc-200 hover:text-[#10b981]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-4 w-4 fill-current"
                  aria-hidden="true"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column (4 cols): Profile Index + Quick-Route Tiles */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Profile Index Spec Card */}
          <div className="spatial-glass flex-1 rounded-3xl p-6">
            <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
                - Profile Index
              </span>
              <span className="font-mono text-[11px] text-zinc-500">SPEC_01</span>
            </div>

            <dl className="mt-4 space-y-3.5 text-xs">
              <div>
                <dt className="font-mono uppercase tracking-wider text-zinc-500">
                  Degree
                </dt>
                <dd className="mt-0.5 font-sans text-sm font-semibold text-zinc-100">
                  {PERSON.education.degree}
                </dd>
                <dd className="font-mono text-[11px] text-zinc-400">
                  {PERSON.education.institution}
                </dd>
              </div>

              <div className="border-t border-white/[0.06] pt-3">
                <dt className="font-mono uppercase tracking-wider text-zinc-500">
                  Academic Timeline
                </dt>
                <dd className="mt-0.5 font-mono text-sm font-medium text-zinc-100">
                  {PERSON.education.timeline}
                </dd>
              </div>

              <div className="border-t border-white/[0.06] pt-3">
                <dt className="font-mono uppercase tracking-wider text-zinc-500">
                  Studio
                </dt>
                <dd className="mt-0.5 font-sans text-sm font-semibold text-zinc-100">
                  {PERSON.brandName}
                </dd>
                <dd className="font-mono text-[11px] text-zinc-400">
                  {PERSON.brandDescription}
                </dd>
              </div>

              <div className="border-t border-white/[0.06] pt-3">
                <dt className="font-mono uppercase tracking-wider text-zinc-500">
                  Leadership &amp; Open-Source
                </dt>
                <dd className="mt-0.5 font-sans text-sm font-semibold text-zinc-100">
                  {PERSON.volunteering.role}
                </dd>
                <dd className="font-mono text-[11px] text-zinc-400">
                  {PERSON.volunteering.org}
                </dd>
              </div>
            </dl>
          </div>

          {/* Compact Quick-Route Tiles */}
          <div className="grid grid-cols-2 gap-3.5">
            <Link
              href="/#work"
              className="clay-tile group flex flex-col justify-between rounded-2xl p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10b981]">
                  - Work
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10b981]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 font-sans text-sm font-semibold text-zinc-100">
                Shipped Systems
              </p>
            </Link>

            <Link
              href="/#credentials"
              className="clay-tile group flex flex-col justify-between rounded-2xl p-4"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#10b981]">
                  - Recruiters
                </span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#10b981]"
                  aria-hidden="true"
                />
              </div>
              <p className="mt-3 font-sans text-sm font-semibold text-zinc-100">
                Credentials
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

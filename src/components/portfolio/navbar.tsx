"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Monogram } from "@/components/portfolio/monogram";
import { PERSON } from "@/data/portfolio";

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Stack", href: "/#stack" },
  { label: "Process", href: "/#process" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <div className="neu-nav-capsule flex items-center justify-between rounded-full px-4 py-2.5 sm:px-5">
        {/* Left: SVG Monogram + Name + Brand */}
        <Link
          href="/"
          className="flex items-center gap-3 min-w-0 group"
          onClick={() => setMobileOpen(false)}
        >
          <Monogram className="h-7 w-7 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-baseline gap-2 truncate">
            <span className="font-sans text-sm font-semibold tracking-tight text-zinc-50">
              {PERSON.fullName}
            </span>
            <span className="hidden sm:inline font-mono text-[11px] text-zinc-400">
              · {PERSON.brandName}
            </span>
          </div>
        </Link>

        {/* Center: Section Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1"
        >
          {NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-full px-3.5 py-1.5 font-mono text-xs text-zinc-400 transition-colors hover:bg-white/[0.06] hover:text-zinc-50"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Right: Primary CTA Pill + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <Link
            href="/#contact"
            className="clay-pill-accent hidden sm:inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-medium text-white"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="clay-pill inline-flex h-9 w-9 items-center justify-center rounded-full text-zinc-200 md:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="spatial-glass mt-2.5 rounded-3xl p-4 md:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center justify-between rounded-2xl px-4 py-2.5 font-mono text-xs text-zinc-200 transition-colors hover:bg-white/[0.06]"
              >
                <span>{item.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
              </Link>
            ))}
          </nav>

          <div className="mt-3 border-t border-white/10 pt-3">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="clay-pill-accent flex w-full items-center justify-center gap-1.5 rounded-full px-4 py-2.5 font-mono text-xs font-medium text-white"
            >
              <span>Start a Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

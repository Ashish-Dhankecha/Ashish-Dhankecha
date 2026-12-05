import React from "react";
import Link from "next/link";
import { Monogram } from "@/components/portfolio/monogram";
import { PERSON } from "@/data/portfolio";
import { siteConfig } from "@/config/site";

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.05] bg-[#292d32] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex items-center gap-3">
          <Monogram className="h-6 w-6 shrink-0" />
          <div>
            <p className="font-sans text-sm font-semibold text-zinc-100">
              {PERSON.fullName}
            </p>
            <p className="font-mono text-[11px] text-zinc-500">
              {PERSON.brandName} · {PERSON.location}
            </p>
          </div>
        </div>

        <nav
          aria-label="Footer Navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400"
        >
          <Link href="/#about" className="hover:text-[#10b981] transition-colors">
            About
          </Link>
          <Link href="/#work" className="hover:text-[#10b981] transition-colors">
            Work
          </Link>
          <Link href="/#stack" className="hover:text-[#10b981] transition-colors">
            Stack
          </Link>
          <Link href="/#process" className="hover:text-[#10b981] transition-colors">
            Process
          </Link>
          <Link href="/#contact" className="hover:text-[#10b981] transition-colors">
            Contact
          </Link>
          <a href={`${siteConfig.labUrl}/blog`} className="hover:text-[#10b981] transition-colors">
            Notes ↗
          </a>
        </nav>

        <p className="font-mono text-[11px] text-zinc-500">
          © {new Date().getFullYear()} {PERSON.fullName}
        </p>
      </div>
    </footer>
  );
}

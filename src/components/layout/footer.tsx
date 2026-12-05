"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Footer() {
  const [localTime, setLocalTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      try {
        const now = new Date();
        const timeString = now.toLocaleTimeString("en-US", {
          timeZone: "Asia/Kolkata",
          hour12: true,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        });
        setLocalTime(timeString);
      } catch {
        setLocalTime("");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer
      aria-label="Site footer"
      className="relative z-10 border-t border-[#e8dfd1] bg-[#f3ede2] py-14 px-4 sm:px-6 lg:px-8 overflow-hidden text-neutral-900 font-sans"
    >
      <div className="mx-auto max-w-6xl">
        {/* Giant Watermark Monogram */}
        <p
          aria-hidden="true"
          className="watermark-stroke mb-10 font-sans font-black whitespace-nowrap text-transparent uppercase select-none text-center sm:text-left text-[clamp(2.5rem,11vw,9.5rem)] leading-none"
        >
          ASHISH
        </p>

        {/* 3-Column Footer Grid */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_auto_auto]">
          {/* Brand & Live System Status Box */}
          <div className="max-w-md">
            <span className="font-mono text-xl font-extrabold text-neutral-900 flex items-center gap-2">
              <span className="text-[#059669]">◆</span> Ashish Dhankecha
            </span>
            <p className="mt-3 text-sm leading-relaxed text-neutral-600 font-sans">
              Building intelligent systems with care — and writing down what they taught me.
            </p>

            {/* Live Status Terminal Box */}
            <div className="mt-6 rounded-xl border border-[#e8dfd1] bg-[#faf6f0] p-4 font-mono text-xs leading-loose text-neutral-700 shadow-sm">
              <p className="font-bold text-[#059669]">ashish@systems ~ % status</p>
              <p>
                location: <span className="text-neutral-900 font-medium">Surat, Gujarat, India</span>
              </p>
              <p>
                local time:{" "}
                <span className="text-neutral-900 tabular-nums font-semibold" suppressHydrationWarning>
                  {localTime || "12:00:00 PM"} IST
                </span>
              </p>
              <p>
                contact:{" "}
                <a
                  href="mailto:ashishdhankecha256@gmail.com"
                  className="text-neutral-900 underline decoration-[#059669] decoration-1 underline-offset-4 hover:text-[#059669] transition-colors"
                >
                  ashishdhankecha256@gmail.com
                </a>
              </p>
            </div>
          </div>

          {/* Explore Links */}
          <nav aria-label="Footer Navigation">
            <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-neutral-500 uppercase">
              Explore
            </h3>
            <ul className="space-y-2.5">
              {[
                { label: "About", href: "/#about" },
                { label: "Skills", href: "/#skills" },
                { label: "Projects", href: "/#projects" },
                { label: "Writing", href: "/#writing" },
                { label: "Education", href: "/#education" },
                { label: "Contact", href: "/#contact" },
                { label: "Blog ↗", href: `${siteConfig.labUrl}/blog`, external: true },
                { label: "Labs ↗", href: siteConfig.labUrl, external: true },
              ].map((item) => (
                <li key={item.label}>
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center text-sm font-mono text-neutral-600 transition-colors hover:text-neutral-900"
                    >
                      <span
                        className="h-0.5 w-0 rounded-full bg-[#059669] transition-all duration-200 group-hover:mr-2 group-hover:w-3"
                        aria-hidden="true"
                      />
                      {item.label}
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      className="group inline-flex items-center text-sm font-mono text-neutral-600 transition-colors hover:text-neutral-900"
                    >
                      <span
                        className="h-0.5 w-0 rounded-full bg-[#059669] transition-all duration-200 group-hover:mr-2 group-hover:w-3"
                        aria-hidden="true"
                      />
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          {/* Elsewhere Links with Visible Handles */}
          <div>
            <h3 className="mb-4 font-mono text-xs font-bold tracking-widest text-neutral-500 uppercase">
              Elsewhere
            </h3>
            <div className="flex flex-col gap-3 font-mono text-xs">
              {/* GitHub */}
              <a
                href="https://github.com/Ashish-Dhankecha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-neutral-700 hover:text-neutral-900 transition-colors group"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8dfd1] bg-[#faf6f0] text-neutral-700 group-hover:border-[#059669] transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
                  </svg>
                </span>
                <span className="truncate">github.com/Ashish-Dhankecha</span>
              </a>

              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/ashish-dhankecha"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 text-neutral-700 hover:text-neutral-900 transition-colors group"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8dfd1] bg-[#faf6f0] text-neutral-700 group-hover:border-[#059669] transition-colors">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </span>
                <span className="truncate">linkedin.com/in/ashish-dhankecha</span>
              </a>

              {/* Email */}
              <a
                href="mailto:ashishdhankecha256@gmail.com"
                className="inline-flex items-center gap-2.5 text-neutral-700 hover:text-neutral-900 transition-colors group"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#e8dfd1] bg-[#faf6f0] text-neutral-700 group-hover:border-[#059669] transition-colors">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <span className="truncate">ashishdhankecha256@gmail.com</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Creed */}
        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-[#e8dfd1] pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center font-mono">
          <p>© {new Date().getFullYear()} Ashish Dhankecha. All rights reserved.</p>
          <p className="text-[11px] text-neutral-500">
            Engineered with Next.js &amp; Tailwind CSS ·{" "}
            <span className="text-neutral-900 font-semibold">I WILL MAKE IT HAPPEN.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

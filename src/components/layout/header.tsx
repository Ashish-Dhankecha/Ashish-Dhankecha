"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "writing", label: "Writing", href: "/#writing" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "contact", label: "Contact", href: "/#contact" },
];

export function Header() {
  const pathname = usePathname();
  const isLabsPage = pathname.startsWith("/labs") || pathname.startsWith("/lab");
  const isMainPage = pathname === "/" || pathname === "";
  const [activeSection, setActiveSection] = useState<string>("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMainPage || isLabsPage) return;
    let ticking = false;

    const checkActiveSection = () => {
      const scrollPosition = window.scrollY + 200;
      for (const link of NAV_LINKS) {
        if (link.href.startsWith("/#")) {
          const el = document.getElementById(link.id);
          if (el) {
            const top = el.offsetTop;
            const height = el.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
              setActiveSection(link.id);
              break;
            }
          }
        }
      }
      ticking = false;
    };

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(checkActiveSection);
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    checkActiveSection();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMainPage, isLabsPage]);

  // On Labs pages, Labs renders its own dedicated internal subheader
  if (isLabsPage) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/85 backdrop-blur-md text-neutral-900 font-sans">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Mark */}
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 group font-mono text-sm font-bold tracking-tight text-neutral-900 hover:text-neutral-600 transition-colors"
          >
            <span className="text-xs text-[#059669] font-bold" aria-hidden="true">
              ◆
            </span>
            <span>Ashish Dhankecha</span>
            <span className="hidden sm:inline-flex text-[11px] font-mono font-medium text-[#059669] border border-[#059669]/30 bg-[#059669]/10 px-2 py-0.5 rounded-full ml-1">
              AI SYSTEMS
            </span>
          </Link>
        </div>

        {/* Center: In-page navigation on home, or back to portfolio */}
        {isMainPage ? (
          <nav aria-label="Main Navigation" className="hidden md:flex items-center gap-6 font-mono text-xs">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`transition-colors py-1 ${
                    isActive
                      ? "text-[#059669] font-bold border-b border-[#059669]"
                      : "text-neutral-600 hover:text-neutral-900"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        ) : (
          <div className="hidden md:flex items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-mono text-xs text-neutral-600 hover:text-neutral-900 transition-colors group"
            >
              <span className="group-hover:-translate-x-0.5 transition-transform">←</span>
              <span>Back to portfolio</span>
            </Link>
          </div>
        )}

        {/* Right: Technical action badges */}
        <div className="flex items-center gap-2 sm:gap-3 font-mono text-xs">
          <Link
            href="/labs"
            className="text-neutral-900 bg-neutral-100 border border-neutral-200 hover:border-neutral-300 px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#059669] animate-pulse" />
            <span>Labs [24]</span>
          </Link>

          <Link
            href="/blog"
            className="hidden sm:inline-flex text-neutral-600 hover:text-neutral-900 px-2 py-1.5 transition-colors"
          >
            Blog ↗
          </Link>

          <a
            href="https://github.com/Ashish-Dhankecha"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex text-neutral-900 bg-neutral-100 border border-neutral-200 hover:border-neutral-300 px-3 py-1.5 rounded-md items-center gap-1.5 transition-all"
          >
            GitHub ↗
          </a>

          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#059669] hover:bg-[#047857] text-white font-semibold transition-all shadow-xs"
          >
            <span>Let&apos;s Talk</span>
          </Link>

          {/* Mobile Menu Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-1.5 px-2 text-neutral-700 hover:text-neutral-900 border border-neutral-200 rounded-md bg-neutral-100 transition-all font-mono"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-b border-neutral-200 bg-white/95 px-4 py-4 flex flex-col gap-2 font-mono text-xs animate-fade-in shadow-lg">
          {!isMainPage && (
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 border border-neutral-200 mb-1 flex items-center justify-between"
            >
              <span>← Back to portfolio</span>
            </Link>
          )}

          {NAV_LINKS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-md text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 transition-colors flex items-center justify-between"
            >
              <span>{item.label}</span>
              <span className="text-neutral-400">→</span>
            </Link>
          ))}

          <div className="pt-2 border-t border-neutral-200 flex items-center justify-between gap-2 mt-1">
            <Link
              href="/labs"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-1.5 rounded-md bg-neutral-100 border border-neutral-200 text-neutral-900 flex items-center gap-1.5"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
              <span>Labs [24]</span>
            </Link>
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-1.5 rounded-md bg-neutral-100 border border-neutral-200 text-neutral-700"
            >
              Blog ↗
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "@/components/theme/theme-context";

const NAV_LINKS = [
  { id: "about", label: "About", href: "/#about" },
  { id: "skills", label: "Skills", href: "/#skills" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "writing", label: "Writing", href: "/#writing" },
  { id: "education", label: "Education", href: "/#education" },
];

export function Header() {
  const pathname = usePathname();
  const isLabsPage = pathname.startsWith("/labs") || pathname.startsWith("/lab");
  const isMainPage = pathname === "/" || pathname === "";
  const { theme, toggleTheme } = useTheme();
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

  // On Labs page, render the specialized Vercel-style Labs layout without the main portfolio floating header
  if (isLabsPage) {
    return null;
  }

  return (
    <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 flex justify-center px-3 sm:px-6 pointer-events-none">
      {/* Refined Floating White Nav Container with Deep Emerald Accents */}
      <nav
        aria-label="Main Navigation"
        className="pointer-events-auto w-full max-w-5xl bg-white/95 backdrop-blur-md text-slate-900 border border-slate-200/90 rounded-full px-4 sm:px-6 py-2 sm:py-2.5 flex items-center justify-between shadow-[0_4px_24px_-4px_rgba(0,0,0,0.06)] transition-all duration-300"
      >
        {/* Left: Brand Identity */}
        <div className="flex flex-col justify-center">
          <Link
            href="/"
            className="flex items-center gap-1.5 group leading-none select-none"
          >
            <span className="font-sans font-extrabold text-slate-900 text-sm sm:text-base tracking-tight hover:text-[#059669] transition-colors">
              Ashish
            </span>
            <span className="text-[#059669] text-xs font-bold" aria-hidden="true">
              ◆
            </span>
            <span className="font-sans font-extrabold text-slate-900 text-sm sm:text-base tracking-tight hover:text-[#059669] transition-colors">
              Dhankecha
            </span>
          </Link>
          <span className="font-mono text-[8px] sm:text-[9px] font-semibold text-slate-400 tracking-wider uppercase block mt-0.5 select-none">
            AI Systems &amp; Agentic Architect
          </span>
        </div>

        {/* Center: Main Page Navigation OR Subpage "Back to portfolio" */}
        {isMainPage ? (
          <div className="hidden md:flex items-center gap-5 lg:gap-7 font-sans">
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={`text-xs sm:text-[13px] transition-colors ${
                    isActive
                      ? "text-[#059669] font-bold"
                      : "text-slate-600 hover:text-[#059669] font-medium"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            {/* Highlighted Contact Pill */}
            <Link
              href="/#contact"
              className="px-3 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-[#059669] font-semibold text-xs hover:bg-emerald-100 transition-all"
            >
              Contact
            </Link>
          </div>
        ) : (
          <div className="hidden md:flex items-center">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-slate-600 hover:text-[#059669] transition-colors group"
            >
              <span className="text-sm group-hover:-translate-x-0.5 transition-transform">
                ←
              </span>
              <span>Back to portfolio</span>
            </Link>
          </div>
        )}

        {/* Right: Action Buttons + Theme Toggle */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Subtle Vertical Divider */}
          <div className="hidden sm:block h-4 w-px bg-slate-200 mx-0.5" />

          {/* Blog ↗ Pill Button */}
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-50 hover:bg-emerald-50 text-slate-700 hover:text-[#059669] font-semibold text-xs border border-slate-200/80 hover:border-emerald-200 transition-all"
          >
            <span>Blog</span>
            <span className="text-[11px] font-mono leading-none">↗</span>
          </Link>

          {/* ● Let's Talk Pill Button (Deep Emerald) */}
          <Link
            href="/#contact"
            className="inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 rounded-full bg-[#059669] hover:bg-[#047857] text-white font-semibold text-xs shadow-xs hover:shadow-emerald-500/20 transition-all"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>Let&apos;s Talk</span>
          </Link>

          {/* ☼ Day / ☾ Dark Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle visual theme"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1 rounded-full bg-slate-50 hover:bg-slate-100 text-slate-600 font-medium text-xs border border-slate-200 transition-all cursor-pointer"
          >
            {theme === "dark" ? (
              <>
                <span className="text-amber-500 font-bold text-sm leading-none">☼</span>
                <span className="hidden xs:inline">Day</span>
              </>
            ) : (
              <>
                <span className="text-slate-700 font-bold text-xs leading-none">☾</span>
                <span className="hidden xs:inline">Dark</span>
              </>
            )}
          </button>

          {/* Mobile Drawer Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden p-1.5 px-2.5 text-slate-700 font-medium text-xs border border-slate-200 rounded-full bg-slate-50 transition-all"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="pointer-events-auto fixed top-16 left-4 right-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-xl flex flex-col gap-2 md:hidden animate-fade-in z-50 text-slate-900">
          {!isMainPage && (
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors flex items-center justify-between border border-slate-100 mb-1"
            >
              <span>← Back to portfolio</span>
              <span className="text-xs font-mono">🏠</span>
            </Link>
          )}

          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 rounded-xl text-xs font-semibold text-slate-700 hover:text-[#059669] hover:bg-slate-50 transition-colors flex items-center justify-between"
              >
                <span>{item.label}</span>
                <span className="text-[10px] font-mono text-slate-400">→</span>
              </Link>
            ))}
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2 rounded-xl text-xs font-bold text-[#059669] bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 transition-colors flex items-center justify-between mt-1"
            >
              <span>Contact</span>
              <span className="text-[10px] font-mono text-[#059669]">→</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-black/10 flex items-center justify-between gap-2">
            <Link
              href="/blog"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-1.5 rounded-full bg-[#D1FAE5] text-[#065F46] border border-black text-xs font-bold shadow-[2px_2px_0px_#000000] flex items-center gap-1"
            >
              <span>Blog</span>
              <span>↗</span>
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-1.5 rounded-full bg-[#059669] text-white border border-black text-xs font-bold shadow-[2px_2px_0px_#000000]"
            >
              Let&apos;s Talk
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

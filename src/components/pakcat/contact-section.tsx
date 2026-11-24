"use client";

import React, { useState } from "react";

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const directEmail = "ashishdhankecha256@gmail.com";

  const handleCopyEmail = async () => {
    try {
      if (typeof navigator !== "undefined" && navigator.clipboard) {
        await navigator.clipboard.writeText(directEmail);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = directEmail;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Build mailto URI as fallback for seamless direct submission
    const mailtoUri = `mailto:${directEmail}?subject=${encodeURIComponent(
      formData.subject || `Portfolio Inquiry from ${formData.name}`
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    window.location.href = mailtoUri;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative z-10 py-20 px-4 sm:px-6 lg:px-8 border-t border-slate-200/80 bg-slate-50/70 text-slate-900"
    >
      <div className="mx-auto max-w-6xl">
        {/* Eyebrow and Heading */}
        <div className="mb-16 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200/90 bg-emerald-50 px-3.5 py-1.5 font-mono text-xs font-semibold text-[#059669]">
            <span className="h-2 w-2 rounded-full bg-[#059669]" aria-hidden="true" />
            06 — Contact
          </span>

          <h2
            id="contact-heading"
            className="mt-6 font-sans text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900"
          >
            Let&apos;s build something
          </h2>

          <div
            className="mt-4 h-1 w-12 rounded-full bg-[#059669] mx-auto"
            aria-hidden="true"
          />

          <p className="mt-4 max-w-2xl text-base sm:text-lg text-slate-600 mx-auto">
            Have an ambitious problem involving cognitive AI architectures, autonomous swarms, or systems engineering? My inbox is open.
          </p>
        </div>

        {/* 2-Column Layout */}
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-5 items-start">
          {/* Left Column (2 Cols): Direct Reachout & Profiles */}
          <div className="space-y-4 lg:col-span-2">
            {/* Direct Email Card */}
            <div className="rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-[#059669]/60 transition-all duration-200">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                    Direct Email
                  </p>
                  <a
                    href={`mailto:${directEmail}`}
                    className="mt-1 block font-mono text-xs sm:text-sm font-bold text-slate-900 hover:text-[#059669] transition-colors truncate"
                  >
                    {directEmail}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 font-mono text-xs text-[#059669] font-bold hover:bg-emerald-100 transition-colors cursor-pointer"
                >
                  {copied ? "Copied! ✓" : "Copy"}
                </button>
              </div>
            </div>

            {/* GitHub Card with visible link & username */}
            <a
              href="https://github.com/Ashish-Dhankecha"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-[#059669]/60 hover:shadow-sm transition-all duration-200 block"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                  GitHub Profile
                </p>
                <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#059669] transition-colors truncate">
                  github.com/Ashish-Dhankecha
                </p>
              </div>
              <span className="shrink-0 text-slate-400 group-hover:text-[#059669] text-sm font-mono group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>

            {/* LinkedIn Card with visible link & username */}
            <a
              href="https://www.linkedin.com/in/ashish-dhankecha"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-slate-200/90 bg-white p-5 shadow-xs hover:border-[#059669]/60 hover:shadow-sm transition-all duration-200 block"
            >
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
                  LinkedIn Profile
                </p>
                <p className="mt-1 font-mono text-xs sm:text-sm font-bold text-slate-900 group-hover:text-[#059669] transition-colors truncate">
                  linkedin.com/in/ashish-dhankecha
                </p>
              </div>
              <span className="shrink-0 text-slate-400 group-hover:text-[#059669] text-sm font-mono group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">
                ↗
              </span>
            </a>

            {/* Response Time Note */}
            <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-4 shadow-xs">
              <p className="font-mono text-xs text-slate-500">
                {"// I usually reply within 24-48 hours"}
              </p>
            </div>
          </div>

          {/* Right Column (3 Cols): Interactive Contact Form */}
          <div className="lg:col-span-3">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 sm:p-8 shadow-xs space-y-4"
            >
              {submitted && (
                <div className="p-4 rounded-xl border border-emerald-200 bg-emerald-50 text-[#059669] text-xs font-mono">
                  Opening your default mail client with your message... If it didn&apos;t open, email directly at {directEmail}.
                </div>
              )}

              <div>
                <label
                  htmlFor="contact-name"
                  className="block font-mono text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  Your Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Ada Lovelace"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 font-sans text-sm text-slate-900 placeholder-slate-400 focus:border-[#059669] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block font-mono text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  Your Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="ada@analytical-engine.io"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 font-sans text-sm text-slate-900 placeholder-slate-400 focus:border-[#059669] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block font-mono text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                  placeholder="Cognitive OS Architecture / Collaboration"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 font-sans text-sm text-slate-900 placeholder-slate-400 focus:border-[#059669] focus:bg-white focus:outline-none transition-colors"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Tell me about what you're building..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50/50 px-4 py-2.5 font-sans text-sm text-slate-900 placeholder-slate-400 focus:border-[#059669] focus:bg-white focus:outline-none transition-colors resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-full bg-[#059669] hover:bg-[#047857] text-white font-medium py-3 text-sm shadow-xs hover:shadow-emerald-500/20 active:translate-y-[1px] transition-all flex items-center justify-center gap-2 mt-2"
              >
                <span>Send Message</span>
                <span>→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

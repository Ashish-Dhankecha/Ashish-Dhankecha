"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Check, Copy, Mail, MapPin, Send } from "lucide-react";
import { siGithub } from "simple-icons";
import { PERSON } from "@/data/portfolio";

interface ContactSectionProps {
  prefillSubject?: string;
  prefillInquiryType?: string;
}

export function ContactSection({
  prefillSubject = "",
  prefillInquiryType = "",
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "fallback">("idle");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    inquiryType: prefillInquiryType,
    subject: prefillSubject,
    details: "",
  });

  useEffect(() => {
    if (prefillSubject || prefillInquiryType) {
      setFormData((prev) => ({
        ...prev,
        subject: prefillSubject || prev.subject,
        inquiryType: prefillInquiryType || prev.inquiryType,
      }));
    }
  }, [prefillSubject, prefillInquiryType]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSON.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const triggerMailtoFallback = () => {
    const subjectLine =
      formData.subject ||
      (formData.inquiryType
        ? `${formData.inquiryType} — ${formData.name}`
        : `Portfolio Inquiry from ${formData.name}`);
    const bodyText = [
      `Name: ${formData.name}`,
      `Email: ${formData.email}`,
      formData.inquiryType ? `Inquiry Type: ${formData.inquiryType}` : null,
      "",
      formData.details,
    ]
      .filter((line) => line !== null)
      .join("\n");

    window.location.href = `mailto:${PERSON.contact.email}?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(bodyText)}`;
    setStatus("fallback");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.details) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      triggerMailtoFallback();
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.name,
          email: formData.email,
          inquiry_type: formData.inquiryType || "General",
          subject: formData.subject || `Portfolio Inquiry from ${formData.name}`,
          message: formData.details,
        }),
      });

      const result = (await response.json()) as { success?: boolean };
      if (response.ok && result.success) {
        setStatus("success");
        setFormData({
          name: "",
          email: "",
          inquiryType: "",
          subject: "",
          details: "",
        });
      } else {
        triggerMailtoFallback();
      }
    } catch {
      triggerMailtoFallback();
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-24 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mb-10">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#10b981]">
          - Contact
        </p>
        <h2
          id="contact-heading"
          className="mt-2 font-sans text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl"
        >
          Start a conversation
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Direct Channels Card (5 cols) */}
        <div className="spatial-glass lg:col-span-5 flex flex-col justify-between rounded-3xl p-6 sm:p-8">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Direct Channels
            </p>
            <p className="mt-3 text-sm leading-relaxed text-zinc-300">
              Available for freelance engineering, AI systems consulting, and
              software roles. Direct email or GitHub is the fastest way to
              reach me.
            </p>

            {/* 1-Click Copy Email */}
            <div className="neu-inset mt-6 rounded-2xl p-4">
              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    Email
                  </p>
                  <a
                    href={`mailto:${PERSON.contact.email}`}
                    className="mt-1 flex items-center gap-2 truncate font-mono text-xs font-medium text-zinc-100 hover:text-[#10b981] transition-colors sm:text-sm"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0 text-[#10b981]" aria-hidden="true" />
                    <span className="truncate">{PERSON.contact.email}</span>
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="clay-pill inline-flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium text-zinc-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#10b981]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-3.5 space-y-3">
              <a
                href={PERSON.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-tile flex items-center justify-between rounded-2xl p-4"
              >
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                    LinkedIn
                  </p>
                  <p className="mt-0.5 truncate font-mono text-xs font-medium text-zinc-200">
                    linkedin.com/in/ashish-dhankecha
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={PERSON.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="clay-tile flex items-center justify-between rounded-2xl p-4"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 shrink-0 fill-zinc-200"
                    aria-hidden="true"
                  >
                    <path d={siGithub.path} />
                  </svg>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                      GitHub
                    </p>
                    <p className="mt-0.5 truncate font-mono text-xs font-medium text-zinc-200">
                      github.com/Ashish-Dhankecha
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-6 flex items-center gap-2 border-t border-white/10 pt-4 font-mono text-xs text-zinc-400">
            <MapPin className="h-3.5 w-3.5 text-[#10b981]" aria-hidden="true" />
            <span>{PERSON.location}</span>
          </div>
        </div>

        {/* Right: Contact Form (7 cols) */}
        <div className="spatial-glass lg:col-span-7 rounded-3xl p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            {status === "success" && (
              <div className="neu-inset rounded-2xl p-4 font-mono text-xs text-[#34d399]">
                Message received. I will respond within 24-48 hours.
              </div>
            )}

            {status === "fallback" && (
              <div className="neu-inset rounded-2xl p-4 font-mono text-xs text-zinc-200">
                Opening your email client with the pre-filled message. You can
                also email{" "}
                <a
                  href={`mailto:${PERSON.contact.email}`}
                  className="font-semibold text-[#10b981] underline"
                >
                  {PERSON.contact.email}
                </a>{" "}
                directly.
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="neu-inset w-full rounded-2xl px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#10b981]/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@company.com"
                  className="neu-inset w-full rounded-2xl px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#10b981]/60 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-inquiry-type"
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
                >
                  Inquiry Type
                </label>
                <input
                  id="contact-inquiry-type"
                  type="text"
                  value={formData.inquiryType}
                  onChange={(e) =>
                    setFormData({ ...formData, inquiryType: e.target.value })
                  }
                  placeholder="Freelance / Full-Time / AI Systems"
                  className="neu-inset w-full rounded-2xl px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#10b981]/60 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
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
                  placeholder="Project scope or role"
                  className="neu-inset w-full rounded-2xl px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#10b981]/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-details"
                className="mb-1.5 block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-400"
              >
                Details *
              </label>
              <textarea
                id="contact-details"
                rows={4}
                required
                value={formData.details}
                onChange={(e) =>
                  setFormData({ ...formData, details: e.target.value })
                }
                placeholder="Share your goals, timeline, or technical constraints..."
                className="neu-inset w-full resize-none rounded-2xl px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-[#10b981]/60 focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={status === "submitting"}
              className="clay-pill-accent inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-xs font-medium text-white disabled:opacity-60"
            >
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {status === "submitting" ? "Sending..." : "Send Inquiry"}
              </span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

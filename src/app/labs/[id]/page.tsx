import React from "react";
import { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import {
  getAllExperiments,
  getExperimentById,
  LAB_EXPERIMENTS,
} from "@/data/lab-experiments";
import {
  getProjectBySlug,
  getAllProjectSlugs,
  getAdjacentProjects,
} from "@/data/projects";
import { siteConfig } from "@/config/site";
import { ExperimentJsonLd, ProjectJsonLd } from "@/components/seo/json-ld";
import { ProjectPageView } from "@/components/projects/project-page-view";
import { CopyButton } from "./copy-button";

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateStaticParams() {
  const experiments = getAllExperiments();
  const projectSlugs = getAllProjectSlugs();
  return [
    ...projectSlugs.map((slug) => ({ id: slug })),
    ...experiments.map((exp) => ({ id: exp.id })),
  ];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;

  const project = getProjectBySlug(id);
  if (project) {
    const title = `${project.title} — ${project.subtitle} | Technical Case Study`;
    const description = project.summary;
    const canonicalUrl = `${siteConfig.url}/labs/${project.slug}`;

    return {
      title,
      description,
      keywords: [
        "Ashish Dhankecha",
        project.title,
        project.subtitle,
        ...(project.snapshot?.stack || []),
        "AI Systems Case Study",
      ],
      alternates: {
        canonical: canonicalUrl,
      },
      openGraph: {
        title,
        description,
        url: canonicalUrl,
        type: "article",
        siteName: siteConfig.name,
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        creator: "@Ashishdhankecha",
      },
    };
  }

  const exp = getExperimentById(id);

  if (!exp) {
    return {
      title: "Record Not Found | Ashish Labs",
    };
  }

  const title = `${exp.name} (${exp.metric}) | Ashish Labs`;
  const description = `${exp.hypothesis} Measured findings: ${Array.isArray(exp.findings) ? exp.findings.join(" ") : exp.findings}`;
  const canonicalUrl = `${siteConfig.url}/labs/${exp.id}`;

  return {
    title,
    description,
    keywords: [
      "Ashish Dhankecha",
      exp.name,
      exp.category,
      exp.categoryLabel,
      "Ashish Labs",
      "Empirical AI Experiment",
      "Cognitive Systems",
    ],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      type: "article",
      siteName: siteConfig.name,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      creator: "@Ashishdhankecha",
    },
  };
}

export default async function ExperimentDetailPage({ params }: Props) {
  const { id } = await params;

  if (id === "ashi") {
    redirect("/labs/aeon");
  }

  const project = getProjectBySlug(id);
  if (project) {
    const { previous, next } = getAdjacentProjects(project.slug);
    return (
      <>
        <ProjectJsonLd project={project} />
        <ProjectPageView
          project={project}
          previousProject={previous}
          nextProject={next}
        />
      </>
    );
  }

  const exp = getExperimentById(id);

  if (!exp) {
    notFound();
  }

  // Find related experiments in same category
  const related = LAB_EXPERIMENTS.filter(
    (e) => e.category === exp.category && e.id !== exp.id
  ).slice(0, 3);

  return (
    <div className="min-h-screen bg-white text-neutral-900 selection:bg-black selection:text-white font-sans antialiased">
      <ExperimentJsonLd experiment={exp} />
      {/* Vercel Labs Sticky Top Header */}
      <header className="sticky top-0 z-50 w-full border-b border-neutral-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Left: Brand + Breadcrumbs */}
          <div className="flex items-center gap-2 font-mono text-xs text-neutral-500">
            <Link
              href="/labs"
              className="flex items-center gap-1.5 text-neutral-900 hover:text-[#059669] transition-colors font-bold"
            >
              <span className="text-xs text-[#059669] font-bold" aria-hidden="true">◆</span>
              <span>Ashish Labs</span>
            </Link>
            <span className="text-neutral-400">/</span>
            <Link
              href="/labs#experiments"
              className="hover:text-neutral-900 transition-colors"
            >
              Experiments
            </Link>
            <span className="text-neutral-400">/</span>
            <span className="text-neutral-900 truncate max-w-[140px] sm:max-w-xs font-semibold">
              {exp.name}
            </span>
          </div>

          {/* Right Navigation */}
          <div className="flex items-center gap-4 text-xs font-mono">
            <Link
              href="/labs#experiments"
              className="hidden sm:inline-flex items-center gap-1 text-[#059669] hover:text-[#047857] transition-colors font-medium"
            >
              <span>← All {LAB_EXPERIMENTS.length} Experiments</span>
            </Link>
            <Link
              href="/blog"
              className="inline-flex items-center gap-1 text-neutral-600 hover:text-neutral-900 transition-colors"
            >
              <span>Blog</span>
              <span className="text-[10px]">↗</span>
            </Link>
            <a
              href="https://github.com/Ashish-Dhankecha"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-neutral-200 bg-neutral-100 px-3 py-1 text-neutral-900 hover:border-[#059669] hover:text-[#059669] transition-all font-semibold"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Top Navigation Back Action */}
        <div className="mb-8 flex items-center justify-between">
          <Link
            href="/labs#experiments"
            className="group inline-flex items-center gap-2 font-mono text-xs text-neutral-600 hover:text-neutral-900 transition-colors font-medium"
          >
            <span className="text-[#059669] transition-transform group-hover:-translate-x-1">
              ←
            </span>
            <span>Back to Labs Directory</span>
          </Link>

          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] text-neutral-500 uppercase tracking-wider">
              {exp.categoryLabel}
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${
                exp.status === "VERIFIED"
                  ? "border border-emerald-200 bg-emerald-50 text-emerald-700"
                  : exp.status === "CERTIFIED"
                  ? "border border-purple-200 bg-purple-50 text-purple-700"
                  : exp.status === "AIR-GAPPED"
                  ? "border border-cyan-200 bg-cyan-50 text-cyan-800"
                  : exp.status === "POST-MORTEM"
                  ? "border border-amber-200 bg-amber-50 text-amber-800"
                  : "border border-neutral-200 bg-neutral-100 text-neutral-700"
              }`}
            >
              {exp.status}
            </span>
          </div>
        </div>

        {/* Experiment Title & Header */}
        <div className="border-b border-neutral-200 pb-10">
          <h1 className="font-mono text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-neutral-900">
            {exp.name}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-neutral-600 max-w-3xl leading-relaxed">
            {exp.metricSubtitle}
          </p>

          {/* 4-Stat Metric Summary Bar */}
          <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 border-t border-neutral-200 pt-6">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-xs">
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium">
                Measured Metric
              </div>
              <div className="mt-1 font-mono text-xl sm:text-2xl font-extrabold text-[#059669]">
                {exp.metric}
              </div>
              <div className="mt-0.5 text-[11px] text-neutral-500">
                Empirical ground truth
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-xs">
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium">
                Target Architecture
              </div>
              <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-neutral-900 truncate" title={exp.target}>
                {exp.target}
              </div>
              <div className="mt-0.5 text-[11px] text-neutral-500">
                System under test
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-xs">
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium">
                Evaluation Scope
              </div>
              <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-neutral-900 truncate" title={exp.dataset}>
                {exp.dataset}
              </div>
              <div className="mt-0.5 text-[11px] text-neutral-500">
                Test dataset
              </div>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4 shadow-xs">
              <div className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium">
                Proof Integrity
              </div>
              <div className="mt-1 font-mono text-xs sm:text-sm font-semibold text-[#059669] flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#059669]" />
                <span>Verified in Local Logs</span>
              </div>
              <div className="mt-0.5 text-[11px] text-neutral-500">
                Zero synthetic metrics
              </div>
            </div>
          </div>
        </div>

        {/* Section: Hypothesis & Problem Statement */}
        <section className="py-10 border-b border-neutral-200">
          <div className="flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-wider text-[#059669] font-medium">
            <span>01</span>
            <span>·</span>
            <span>Core Engineering Hypothesis</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mb-4">
            Hypothesis &amp; Objective
          </h2>
          <p className="text-base sm:text-lg text-neutral-700 leading-relaxed max-w-3xl">
            {exp.hypothesis}
          </p>

          <div className="mt-6 rounded-xl border border-neutral-200 bg-neutral-50 p-6">
            <h3 className="font-mono text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-2">
              Architecture Summary
            </h3>
            <p className="text-sm text-neutral-700 leading-relaxed">
              {exp.architectureSummary}
            </p>
          </div>
        </section>

        {/* Section: Test Environment & Hardware Setup */}
        <section className="py-10 border-b border-neutral-200">
          <div className="flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-wider text-[#059669] font-medium">
            <span>02</span>
            <span>·</span>
            <span>Experimental Environment</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mb-6">
            Environment &amp; Isolation
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <span className="font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                Execution Runtime
              </span>
              <p className="mt-1 font-mono text-xs text-neutral-900 font-medium">
                {exp.environment.runtime}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <span className="font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                Hardware Host
              </span>
              <p className="mt-1 font-mono text-xs text-neutral-900 font-medium">
                {exp.environment.hardware}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <span className="font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                Dependencies &amp; Harness
              </span>
              <p className="mt-1 font-mono text-xs text-neutral-900 font-medium">
                {exp.environment.dependencies}
              </p>
            </div>

            <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-4">
              <span className="font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                Process Isolation
              </span>
              <p className="mt-1 font-mono text-xs text-neutral-900 font-medium">
                {exp.environment.isolation}
              </p>
            </div>
          </div>
        </section>

        {/* Section: Methodology & Protocol */}
        <section className="py-10 border-b border-neutral-200">
          <div className="flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-wider text-[#059669] font-medium">
            <span>03</span>
            <span>·</span>
            <span>Experimental Protocol</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mb-6">
            Step-by-Step Methodology
          </h2>

          <ol className="space-y-4">
            {exp.methodology.map((step, idx) => (
              <li
                key={idx}
                className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-700 leading-relaxed"
              >
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white font-mono text-xs font-bold text-[#059669] shadow-xs">
                  {idx + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </section>

        {/* Section: Quantitative Findings */}
        <section className="py-10 border-b border-neutral-200">
          <div className="flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-wider text-[#059669] font-medium">
            <span>04</span>
            <span>·</span>
            <span>Empirical Outcomes</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mb-6">
            Measured Findings
          </h2>

          <div className="space-y-3">
            {exp.findings.map((finding, idx) => (
              <div
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 text-sm text-neutral-800 leading-relaxed"
              >
                <span className="text-[#059669] font-bold shrink-0 mt-0.5">✓</span>
                <span>{finding}</span>
              </div>
            ))}
          </div>

          {/* Failure modes analysis */}
          {exp.failureModes.length > 0 && (
            <div className="mt-8 rounded-xl border border-amber-200 bg-amber-50/60 p-5">
              <h3 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-amber-800 mb-2">
                <span>⚠</span>
                <span>Discovered Failure Modes &amp; Edge Cases</span>
              </h3>
              <ul className="space-y-2 text-xs sm:text-sm text-neutral-700">
                {exp.failureModes.map((fm, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-600 font-bold">•</span>
                    <span>{fm}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Section: THE EVIDENCE & PROOFS DOSSIER (Core Requirement) */}
        <section className="py-10 border-b border-neutral-200">
          <div className="flex items-center gap-2 mb-3 font-mono text-xs uppercase tracking-wider text-[#059669] font-medium">
            <span>05</span>
            <span>·</span>
            <span>Evidence &amp; Artifact Verification</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-medium tracking-tight text-neutral-900 mb-2">
            The Proof Dossier
          </h2>
          <p className="text-sm text-neutral-600 mb-6 leading-relaxed">
            Every test claim is backed by exact file paths, reproduction CLI commands, and verbatim raw output extracted from the real run on local drive storage.
          </p>

          {/* File System Evidence Path */}
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 mb-6">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium">
                Local On-Disk Evidence Path
              </span>
              <CopyButton text={exp.proof.filePath} label="Copy Path" />
            </div>
            <code className="block font-mono text-xs sm:text-sm text-[#059669] break-all bg-white p-3 rounded-lg border border-neutral-200 font-medium">
              {exp.proof.filePath}
            </code>
          </div>

          {/* Reproduction CLI Command */}
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 mb-6">
            <div className="flex items-center justify-between gap-4 mb-2">
              <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-500 font-medium">
                Reproduction CLI Command
              </span>
              <CopyButton text={exp.proof.reproduceCommand} label="Copy Command" />
            </div>
            <code className="block font-mono text-xs sm:text-sm text-neutral-200 break-all bg-neutral-950 p-3 rounded-lg border border-neutral-800">
              {exp.proof.reproduceCommand}
            </code>
          </div>

          {/* Verbatim Raw Output / Log Extract */}
          <div className="rounded-xl border border-neutral-200 bg-neutral-50 p-5 overflow-hidden">
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#059669]" />
                <span className="font-mono text-[10px] uppercase tracking-wider text-neutral-700 font-semibold">
                  Verbatim Raw Output / Audit Record
                </span>
              </div>
              <CopyButton text={exp.proof.rawOutput} label="Copy Raw Output" />
            </div>

            <div className="relative rounded-lg border border-neutral-800 bg-neutral-950 p-4 font-mono text-xs leading-relaxed text-neutral-200 max-h-96 overflow-y-auto scrollbar-thin">
              <pre className="whitespace-pre-wrap break-words">{exp.proof.rawOutput}</pre>
            </div>
          </div>
        </section>

        {/* Section: Related Experiments */}
        {related.length > 0 && (
          <section className="py-12 border-b border-neutral-200">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-neutral-600">
                Related Experiments in {exp.categoryLabel}
              </h3>
              <Link
                href="/labs#experiments"
                className="font-mono text-xs text-[#059669] hover:underline font-medium"
              >
                View all →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {related.map((rel) => (
                <Link
                  key={rel.id}
                  href={`/labs/${rel.id}`}
                  className="group rounded-xl border border-neutral-200 bg-neutral-50 p-4 transition-all hover:border-neutral-300 hover:bg-neutral-100/60 shadow-xs"
                >
                  <div className="font-mono text-[10px] text-neutral-500 uppercase">
                    {rel.status}
                  </div>
                  <h4 className="mt-1 font-mono text-sm font-semibold text-neutral-900 group-hover:text-[#059669] transition-colors truncate">
                    {rel.name}
                  </h4>
                  <p className="mt-2 font-mono text-xs font-bold text-[#059669]">
                    {rel.metric}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Bottom Navigation */}
        <div className="py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <Link
            href="/labs#experiments"
            className="rounded-full border border-neutral-200 bg-neutral-100 px-6 py-2.5 font-mono text-xs font-semibold text-neutral-900 hover:border-[#059669] hover:text-[#059669] transition-all"
          >
            ← Back to All Experiments
          </Link>

          <Link
            href="/blog"
            className="rounded-full border border-neutral-300 bg-neutral-900 text-white px-6 py-2.5 font-mono text-xs font-bold hover:bg-neutral-800 transition-all shadow-xs"
          >
            Read Technical Lab Notes in Blog ↗
          </Link>
        </div>
      </main>

      {/* Vercel Labs Directory Footer */}
      <footer className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 text-sm text-neutral-500 font-sans border-t border-neutral-200">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
          <p>© {new Date().getFullYear()} Ashish Labs · Surat, Gujarat, India</p>
          <p className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#059669]" />
            <span>All invariants verified in local codebases.</span>
          </p>
        </div>
      </footer>
    </div>
  );
}

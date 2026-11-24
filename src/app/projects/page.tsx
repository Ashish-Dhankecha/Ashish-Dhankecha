import { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/config/site";
import { allProjects } from "@/data/projects";
import { BuildEvolutionGraph } from "@/components/projects/build-evolution-graph";

export const metadata: Metadata = {
  title: "Systems & Technical Case Studies | Ashish Labs",
  description:
    "Deep technical case studies, architectural blueprints, empirical failure post-mortems, and system evolutions engineered by Ashish Dhankecha.",
  alternates: {
    canonical: `${siteConfig.url}/projects`,
  },
  openGraph: {
    title: "Systems & Technical Case Studies | Ashish Labs",
    description:
      "Deep technical case studies, architectural blueprints, empirical failure post-mortems, and system evolutions engineered by Ashish Dhankecha.",
    url: `${siteConfig.url}/projects`,
    siteName: siteConfig.name,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Systems & Technical Case Studies | Ashish Labs",
    description:
      "Deep technical case studies, architectural blueprints, and system evolutions engineered by Ashish Dhankecha.",
    creator: "@Ashishdhankecha",
  },
};

export default function ProjectsIndexPage() {
  const flagship = allProjects.find((p) => p.isFlagship);
  const otherProjects = allProjects.filter((p) => !p.isFlagship);

  return (
    <main className="min-h-screen bg-black text-white pt-24 pb-20 md:pt-32 md:pb-28 relative overflow-hidden font-sans">
      {/* Background Ambient Soft Emerald Glows */}
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(5,150,105,0.06),transparent_70%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed inset-0 z-0 bg-[radial-gradient(ellipse_60%_40%_at_50%_100%,rgba(5,150,105,0.04),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="section-container relative z-10 space-y-16">
        {/* Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs text-[#059669] font-semibold border border-[#059669]/30 bg-[#059669]/10 px-2.5 py-0.5 rounded-full">
              ◆ 03
            </span>
            <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest font-semibold">
              Systems Dossier // Technical Case Studies
            </span>
            <div className="h-px flex-1 max-w-xs bg-neutral-800" />
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white font-sans tracking-tight">
            Systems I&apos;ve Built
          </h1>
          <p className="text-base sm:text-lg text-neutral-400 font-sans leading-relaxed">
            I don&apos;t treat projects as static portfolio cards. Each system below is documented with
            exhaustive architectural diagrams, empirical invariant tests, failure post-mortems, and real engineering trade-offs.
          </p>
        </div>

        {/* Flagship System Feature */}
        {flagship && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 font-mono text-xs text-[#059669]">
              <span className="w-2.5 h-2.5 rounded-full bg-[#059669] animate-pulse" />
              <span className="font-semibold uppercase tracking-wider">
                FLAGSHIP COGNITIVE SYSTEM // ACTIVE LONG-TERM BUILD
              </span>
            </div>

            <div className="p-6 sm:p-8 lg:p-10 rounded-3xl border border-neutral-800 relative overflow-hidden bg-neutral-950 shadow-2xl hover:border-neutral-700 transition-all duration-300">
              <div
                className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 bg-[radial-gradient(circle,rgba(5,150,105,0.08)_0%,transparent_70%)] blur-2xl"
                aria-hidden="true"
              />

              <div className="relative z-10 space-y-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div>
                    <span className="font-mono text-xs text-neutral-400">
                      {flagship.startDate} — {flagship.endDate}
                    </span>
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-sans tracking-tight mt-1">
                      {flagship.title}
                    </h2>
                    <p className="text-base sm:text-lg text-[#059669] font-sans font-medium mt-1">
                      {flagship.subtitle}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-[#059669] bg-[#059669]/10 border border-[#059669]/30 px-3 py-1 rounded-full shrink-0 font-medium">
                    ● {flagship.statusLabel}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-neutral-300 font-sans leading-relaxed max-w-3xl">
                  {flagship.summary}
                </p>

                {/* Key Metrics Quick Ribbon */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-neutral-800 font-mono text-xs">
                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl">
                    <span className="text-neutral-500 block text-[10px] uppercase">MONOREPO SCALE</span>
                    <span className="text-white font-semibold text-sm">28 Packages</span>
                  </div>
                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl">
                    <span className="text-neutral-500 block text-[10px] uppercase">LOCAL INFERENCE</span>
                    <span className="text-white font-semibold text-sm">5.4s Turn Latency</span>
                  </div>
                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl">
                    <span className="text-neutral-500 block text-[10px] uppercase">INVARIANT TESTS</span>
                    <span className="text-[#059669] font-semibold text-sm">181 / 181 Passed</span>
                  </div>
                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl">
                    <span className="text-neutral-500 block text-[10px] uppercase">CRITICAL AUDIT</span>
                    <span className="text-white font-semibold text-sm">Vacuous Success Patch</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {flagship.snapshot.stack.slice(0, 5).map((t) => (
                      <span key={t} className="px-2.5 py-1 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300">
                        {t}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${flagship.slug}`}
                    className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#059669] hover:bg-[#047857] text-white transition-all rounded-full font-semibold shadow-xs"
                  >
                    <span>EXPLORE ÆON DEEP CASE STUDY</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Other Systems & Hackathon Projects */}
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-3 pb-2 border-b border-neutral-800 font-mono">
            <h3 className="text-xs sm:text-sm text-neutral-300 tracking-widest uppercase font-semibold">
              SOVEREIGN SYSTEMS, HACKATHONS &amp; ARCHITECTURAL MILESTONES
            </h3>
            <span className="text-xs text-neutral-500">
              {otherProjects.length} Documented Systems
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
            {otherProjects.map((p) => (
              <div
                key={p.slug}
                className="bg-neutral-950 p-6 rounded-2xl border border-neutral-800 shadow-xl flex flex-col justify-between space-y-6 group hover:border-neutral-700 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                    <span className="text-[#059669] uppercase tracking-wider font-semibold">
                      {p.snapshot.type}
                    </span>
                    <span className="text-neutral-500">{p.startDate}</span>
                  </div>

                  <h4 className="text-xl font-bold text-white font-sans group-hover:text-[#059669] transition-colors">
                    {p.title}
                  </h4>
                  <p className="text-xs font-mono text-neutral-400">
                    {p.subtitle}
                  </p>

                  <p className="text-xs sm:text-sm text-neutral-300 font-sans leading-relaxed">
                    {p.summary}
                  </p>

                  <div className="p-3.5 bg-neutral-900 border border-neutral-800 rounded-xl text-xs font-mono space-y-1">
                    <span className="text-[10px] text-neutral-500 uppercase block">
                      KEY TAKEAWAY:
                    </span>
                    <p className="text-[11px] text-neutral-200 font-sans italic">
                      &ldquo;{p.lessons.takeaways[0]?.insight || p.tagline}&rdquo;
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-neutral-800 font-mono text-xs">
                  <div className="flex flex-wrap gap-1.5">
                    {p.snapshot.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-0.5 rounded-md text-[10px] bg-neutral-900 border border-neutral-800 text-neutral-400">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/projects/${p.slug}`}
                    className="w-full text-center block px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-neutral-700 text-neutral-300 hover:text-white transition-all font-medium"
                  >
                    [READ CASE STUDY →]
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* System Build Evolution Graph */}
        <BuildEvolutionGraph />
      </div>
    </main>
  );
}

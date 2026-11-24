import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { LabsCollectionJsonLd } from "@/components/seo/json-ld";

export const metadata: Metadata = {
  title: "Empirical Systems Lab — 24 Verified Experiments | Ashish Labs",
  description:
    "24 empirical AI and cognitive systems experiments engineered and verified by Ashish Dhankecha. Covering sub-2B SLM inference benchmarks, chaos testing, episodic memory gatekeepers, and sovereign container sandboxing with verbatim reproduction commands.",
  alternates: {
    canonical: `${siteConfig.url}/labs`,
  },
  openGraph: {
    title: "Empirical Systems Lab — 24 Verified Experiments | Ashish Labs",
    description:
      "24 empirical AI and cognitive systems experiments engineered and verified by Ashish Dhankecha. Verbatim reproduction commands, test runs, and on-disk proofs.",
    url: `${siteConfig.url}/labs`,
    siteName: siteConfig.name,
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Empirical Systems Lab — 24 Verified Experiments | Ashish Labs",
    description:
      "24 empirical AI and cognitive systems experiments engineered and verified by Ashish Dhankecha with verbatim reproduction proofs.",
    creator: "@Ashishdhankecha",
  },
  keywords: [
    "Ashish Dhankecha",
    "AI Experiments",
    "Cognitive Systems Lab",
    "Local SLM Benchmarks",
    "llama.cpp latency",
    "AST Invariants",
    "Docker Sandboxing",
    "Vacuous Success Bug",
    "Phase X.2 Latency Attribution",
    "Agent Chaos Testing",
    "Empirical AI Research",
  ],
};

export default function LabsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <LabsCollectionJsonLd />
      {children}
    </>
  );
}

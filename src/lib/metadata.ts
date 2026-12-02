import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

interface MetadataProps {
  title?: string;
  description?: string;
  image?: string;
  canonical?: string;
  noIndex?: boolean;
  keywords?: string[];
  type?: "website" | "article" | "profile";
}

const DEFAULT_KEYWORDS = [
  "Ashish Dhankecha",
  "AI Developer",
  "Systems Builder",
  "Cognitive AI Operating Systems",
  "Sovereign Local Inference",
  "Autonomous Agents",
  "Small Language Models",
  "SLMs",
  "llama.cpp",
  "PyTorch",
  "GGUF Quantization",
  "Docker Sandboxing",
  "AST Invariants",
  "Multi-Agent Swarms",
  "SSASIT Surat",
  "Computer Engineering",
  "ÆON OS",
  "ÆON Cognitive OS",
  "SIH26117",
  "Ashish Labs",
  "lab.ashishdhankecha.com",
  "Next.js",
  "TypeScript",
  "Full-Stack Engineering",
  "AI Engineer India",
];

export function constructMetadata({
  title,
  description = siteConfig.description,
  image = "/opengraph-image",
  canonical,
  noIndex = false,
  keywords = DEFAULT_KEYWORDS,
  type = "website",
}: MetadataProps = {}): Metadata {
  const fullTitle = title ? `${title} — ${siteConfig.name}` : siteConfig.title;
  const canonicalUrl = canonical || siteConfig.url;

  return {
    title: fullTitle,
    description,
    keywords,
    authors: [{ name: "Ashish Dhankecha", url: siteConfig.url }],
    creator: "Ashish Dhankecha",
    publisher: siteConfig.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: canonicalUrl,
    },
    manifest: "/manifest.webmanifest",
    category: "technology",
    openGraph: {
      title: fullTitle,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: "en_US",
      type,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: fullTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
      creator: "@Ashishdhankecha",
      site: "@Ashishdhankecha",
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    icons: {
      icon: [
        { url: "/logo.svg", type: "image/svg+xml" },
        { url: "/icon.svg", type: "image/svg+xml" },
      ],
      apple: [{ url: "/logo.svg" }],
    },
  };
}

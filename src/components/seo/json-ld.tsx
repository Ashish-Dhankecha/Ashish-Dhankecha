import React from "react";
import { siteConfig } from "@/config/site";
import { PERSON, PROJECTS } from "@/data/portfolio";
import { ProjectCaseStudy } from "@/types/project-case-study";

/**
 * Global Person, WebSite, ProfilePage, and Featured Systems JSON-LD Schema.org graph.
 * Informs search engines and AI Answer Engines (ChatGPT, Claude, Perplexity, Gemini)
 * about Ashish Dhankecha's canonical identity, credentials, and shipped systems.
 */
export function PersonAndWebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: PERSON.fullName,
        givenName: "Ashish",
        familyName: "Dhankecha",
        jobTitle: "AI Developer & Systems Builder",
        description: siteConfig.description,
        url: siteConfig.url,
        image: `${siteConfig.url}/opengraph-image`,
        email: `mailto:${PERSON.contact.email}`,
        sameAs: [
          PERSON.contact.github,
          PERSON.contact.linkedin,
          "https://twitter.com/Ashishdhankecha",
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: "Surat",
          addressRegion: "Gujarat",
          addressCountry: "India",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: PERSON.education.institution,
          address: {
            "@type": "PostalAddress",
            addressLocality: "Surat",
            addressRegion: "Gujarat",
            addressCountry: "India",
          },
        },
        knowsAbout: [
          "Cognitive AI Operating Systems",
          "Autonomous Agent Architectures",
          "Sovereign Local SLM Inference",
          "llama.cpp Quantization & GGUF",
          "PyTorch",
          "Python Strict Typing & AST Invariants",
          "Next.js & TypeScript Full-Stack Engineering",
          "Air-Gapped Docker Sandboxing",
          "PostgreSQL & pgvector Hybrid Search",
          "SQLite Write-Ahead Logging (WAL)",
          "Deterministic State Machine Design",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        headline: siteConfig.title,
        description: siteConfig.description,
        publisher: {
          "@id": `${siteConfig.url}/#person`,
        },
        inLanguage: "en-US",
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profile`,
        url: siteConfig.url,
        name: siteConfig.title,
        isPartOf: {
          "@id": `${siteConfig.url}/#website`,
        },
        about: {
          "@id": `${siteConfig.url}/#person`,
        },
        mainEntity: {
          "@id": `${siteConfig.url}/#person`,
        },
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#selected-work`,
        name: "Selected Systems & Projects by Ashish Dhankecha",
        itemListElement: PROJECTS.map((project, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: project.title,
          url: project.liveUrl || project.repoUrl || `${siteConfig.url}/#work`,
          description: project.summary,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * FAQ Schema for AI Answer Engine Optimization (AEO).
 * Answers common queries AI search engines receive about Ashish Dhankecha,
 * his shipped systems, engineering process, and availability.
 */
export function FaqJsonLd() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Who is Ashish Dhankecha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ashish Dhankecha is an AI Developer, Systems Builder, and Computer Engineering student (SSASIT Surat, 2024–2028) based in Surat, Gujarat, India. He builds local SLM runtimes, autonomous agent architectures, and full-stack Next.js and TypeScript software.",
        },
      },
      {
        "@type": "Question",
        name: "What flagship systems has Ashish Dhankecha built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ashish Dhankecha architected ÆON Cognitive OS, a 24-package acyclic Python cognitive operating system with a hash-chained PostgreSQL event ledger, Ed25519 constitution, bwrap-confined coding engine, and local BAAI/bge-base-en-v1.5 embeddings, and SIH26117 Sovereign Workbench, an air-gapped on-premise compliance workbench running local Qwen SLMs and pgvector inside Docker sandboxes with zero external network egress.",
        },
      },
      {
        "@type": "Question",
        name: "How does Ashish Dhankecha approach engineering?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "He follows a 6-step engineering loop: Understand (first-principles constraints), Learn (master required tools rapidly), Architect (explicit subsystem boundaries and ADRs), Build (strictly typed modular code), Test (empirical stress tests and latency benchmarks), and Improve (eliminate vacuous successes and patch root causes).",
        },
      },
      {
        "@type": "Question",
        name: "What is Ashish Dhankecha's tech stack?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "His stack spans Python, TypeScript, Next.js, React, Tailwind CSS, PyTorch, llama.cpp, FastAPI, Node.js, PostgreSQL, SQLite, Docker, Linux, Rust, C++, Redis, GraphQL, Prisma, uv, Pydantic, Hugging Face, Ollama, and Cloudflare.",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact Ashish Dhankecha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can reach Ashish Dhankecha via email at ashishdhankecha256@gmail.com, on GitHub at https://github.com/Ashish-Dhankecha, or on LinkedIn at https://www.linkedin.com/in/ashish-dhankecha. He is available for freelance engineering and software roles.",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

/**
 * SoftwareApplication JSON-LD for project case studies at /projects/[slug]
 */
export function ProjectJsonLd({ project }: { project: ProjectCaseStudy }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    headline: project.tagline,
    description: project.summary,
    url: `${siteConfig.url}/projects/${project.slug}`,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Linux",
    author: {
      "@id": `${siteConfig.url}/#person`,
    },
    featureList: project.verification?.metrics?.map((m) => `${m.label}: ${m.value}`) || [],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

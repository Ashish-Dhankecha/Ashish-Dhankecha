import React from "react";
import { siteConfig } from "@/config/site";
import { PERSON, PROJECTS } from "@/data/portfolio";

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
        worksFor: {
          "@type": "Organization",
          name: PERSON.brandName,
          url: siteConfig.labUrl,
          description: PERSON.brandDescription,
        },
        sameAs: [
          PERSON.contact.github,
          PERSON.contact.linkedin,
          siteConfig.labUrl,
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
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Ashish Labs",
            url: siteConfig.labUrl,
            description:
              "Empirical AI and systems engineering lab publishing 62+ verified engineering notes, ADRs, and post-mortems across ÆON, Leo, and VANI.",
          },
          ...PROJECTS.map((project, idx) => ({
            "@type": "ListItem",
            position: idx + 2,
            name: project.title,
            url: project.liveUrl,
            description: project.summary,
          })),
        ],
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
 * Ashish Labs, his shipped systems, engineering process, and availability.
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
          text: "Ashish Dhankecha is an AI Developer, Systems Builder, and Computer Engineering student (SSASIT Surat, 2024–2028) based in Surat, Gujarat, India. Through Ashish Labs, he builds local SLM runtimes, autonomous agent architectures, and full-stack Next.js and TypeScript software.",
        },
      },
      {
        "@type": "Question",
        name: "What is Ashish Labs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ashish Labs (https://lab.ashishdhankecha.com) is Ashish Dhankecha's independent AI systems and software engineering lab. It publishes 62+ verified engineering notes, architectural decision records (ADRs), latency benchmarks, and failure post-mortems across ÆON, Leo, and VANI.",
        },
      },
      {
        "@type": "Question",
        name: "What flagship systems has Ashish Dhankecha built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ashish Dhankecha architected ÆON Cognitive OS (https://lab.ashishdhankecha.com/aeon), a 28-package acyclic Python AI operating system with SQLite WAL episodic memory and 5.4s local llama.cpp turn latency, and SIH26117 Sovereign Workbench (https://lab.ashishdhankecha.com/sih), an air-gapped on-premise compliance workbench running local Qwen SLMs and pgvector inside Docker sandboxes with zero external network egress.",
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

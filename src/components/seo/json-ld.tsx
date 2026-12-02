import React from "react";
import { siteConfig } from "@/config/site";

/**
 * Global Person and WebSite JSON-LD Schema.org representation.
 * Informs Google, Bing, and AI Answer Engines (ChatGPT, Claude, Perplexity, Gemini)
 * about Ashish Dhankecha's canonical identity, credentials, specialties, and profiles.
 */
export function PersonAndWebSiteJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${siteConfig.url}/#person`,
        name: "Ashish Dhankecha",
        givenName: "Ashish",
        familyName: "Dhankecha",
        jobTitle: "AI Developer & Systems Builder",
        description:
          "AI developer and systems builder specialized in cognitive runtimes, sovereign local SLM inference, autonomous agent state machines, and empirical AST invariant verification.",
        url: siteConfig.url,
        image: `${siteConfig.url}/icon.svg`,
        email: "mailto:ashishdhankecha256@gmail.com",
        sameAs: [
          "https://github.com/Ashish-Dhankecha",
          "https://www.linkedin.com/in/ashish-dhankecha",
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
          name: "SSASIT Surat · Gujarat Technological University",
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
          "llama.cpp Quantization & Memory Layouts",
          "PyTorch Deep Learning & Attention Kernels",
          "Python Strict Typing & AST Invariants",
          "Sub-2B and 7B Small Language Models (SLMs)",
          "Air-Gapped Docker Sandboxing",
          "PostgreSQL & pgvector Hybrid Search",
          "SQLite Write-Ahead Logging (WAL)",
          "Multi-Agent Swarm Evaluation",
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
        name: "Ashish Dhankecha — Portfolio & Empirical Systems Lab",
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
 * Answers the most frequent queries AI search engines (Perplexity, ChatGPT, Claude)
 * receive regarding Ashish Dhankecha, his systems, and his lab experiments.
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
          text: "Ashish Dhankecha is an AI Developer and Systems Builder based in Surat, Gujarat, India. He specializes in cognitive runtimes, sovereign local SLM inference, autonomous agent state machines, and empirical systems engineering.",
        },
      },
      {
        "@type": "Question",
        name: "What is Ashish Labs?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ashish Labs (accessible at /labs) is Ashish Dhankecha's empirical research lab documenting 24 reproducible engineering experiments across local SLM inference benchmarks, chaos testing, cognitive memory architectures, container sandboxing, and edge intelligence. Every experiment includes verifiable reproduction CLI commands, failure mode audits, and raw execution logs.",
        },
      },
      {
        "@type": "Question",
        name: "What flagship projects has Ashish Dhankecha built?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Ashish Dhankecha is the architect behind ÆON, an autonomous personal cognitive operating system featuring a 28-package uv workspace with zero circular dependencies, episodic memory gatekeepers, and sovereign offline SLM inference. He also engineered the SIH26117 air-gapped on-premise industrial AI compliance workbench.",
        },
      },
      {
        "@type": "Question",
        name: "What is Ashish Dhankecha's technology toolkit?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "His primary everyday toolkit includes llama.cpp (quantized local inference and GGUF layouts), PyTorch, Python with strict AST validation, Docker sandboxes, PostgreSQL with pgvector, SQLite in WAL mode, uv modern Python tooling, Linux (Ubuntu/Arch), and local SLMs (Qwen 2.5, Llama 3).",
        },
      },
      {
        "@type": "Question",
        name: "How can I contact Ashish Dhankecha?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "You can reach Ashish directly via email at ashishdhankecha256@gmail.com, on GitHub at github.com/Ashish-Dhankecha, or on LinkedIn at linkedin.com/in/ashish-dhankecha.",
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

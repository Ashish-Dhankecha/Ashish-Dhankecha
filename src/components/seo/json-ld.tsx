import React from "react";
import { siteConfig } from "@/config/site";
import { LAB_EXPERIMENTS, LabExperiment } from "@/data/lab-experiments";
import { ProjectCaseStudy } from "@/types/project-case-study";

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
          text: "Ashish Dhankecha is the architect behind ÆON (Ashi), an autonomous personal cognitive operating system featuring a 28-package uv workspace with zero circular dependencies, episodic memory gatekeepers, and sovereign offline SLM inference. He also engineered the SIH26117 air-gapped on-premise industrial AI compliance workbench.",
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

/**
 * CollectionPage & ItemList JSON-LD for the 24 Verified Lab Experiments at /labs
 */
export function LabsCollectionJsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Empirical Systems Lab — 24 Verified Experiments",
    description:
      "A directory of 24 empirical AI and cognitive systems experiments engineered and verified by Ashish Dhankecha. Covering sub-2B SLM inference, chaos audits, episodic memory, and container sandboxing.",
    url: `${siteConfig.url}/labs`,
    author: {
      "@id": `${siteConfig.url}/#person`,
    },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: LAB_EXPERIMENTS.length,
      itemListElement: LAB_EXPERIMENTS.map((exp, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${siteConfig.url}/labs/${exp.id}`,
        name: exp.name,
        description: exp.hypothesis,
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * TechArticle & SoftwareSourceCode JSON-LD for individual experiment detail pages at /labs/[id]
 */
export function ExperimentJsonLd({ experiment }: { experiment: LabExperiment }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: `${experiment.name} (${experiment.metric})`,
    description: experiment.hypothesis,
    url: `${siteConfig.url}/labs/${experiment.id}`,
    datePublished: "2026-11-20",
    author: {
      "@id": `${siteConfig.url}/#person`,
    },
    publisher: {
      "@id": `${siteConfig.url}/#website`,
    },
    articleBody: `Hypothesis: ${experiment.hypothesis}. Measured Findings: ${Array.isArray(experiment.findings) ? experiment.findings.join("; ") : experiment.findings}. Failure Mode Analysis: ${Array.isArray(experiment.failureModes) ? experiment.failureModes.join("; ") : experiment.failureModes || ""}. Reproduction Command: ${experiment.proof?.reproduceCommand || ""}`,
    dependencies: experiment.environment?.dependencies || "POSIX Linux, Python 3.12",
    about: [
      {
        "@type": "Thing",
        name: experiment.category,
      },
      {
        "@type": "Thing",
        name: experiment.categoryLabel,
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

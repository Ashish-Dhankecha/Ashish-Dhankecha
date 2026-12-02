export type ProjectClassification = "Production" | "Open-Source" | "Prototype";

export interface SchematicNode {
  stage: "Edge" | "Core" | "Ops";
  label: string;
  detail: string;
}

export interface ArchitectureLayer {
  layer: string;
  responsibility: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  classification: ProjectClassification;
  badgeLabel?: string;
  liveUrl: string;
  previewImage: string;
  repoUrl: string | null;
  repoLabel: string;
  summary: string;
  role: string;
  schematic: [SchematicNode, SchematicNode, SchematicNode];
  highlights: string[];
  architectureLayers: ArchitectureLayer[];
  stack: string[];
  featured?: boolean;
}

export interface ClientService {
  index: string;
  category: string;
  title: string;
  tagline: string;
  deliverables: [string, string, string];
  subject: string;
}

export interface StackItem {
  name: string;
  iconKey: string;
}

export const PERSON = {
  fullName: "Ashish Dhankecha",
  monogram: "AD",
  brandName: "Ashish Labs",
  brandDescription: "Independent AI Systems & Full-Stack Engineering Lab",
  location: "Surat, Gujarat, India",
  statusBadge: "Computer Engineering Student · Available for Freelance & Roles",
  headline: "Architecting cognitive runtimes & production software from first principles.",
  bio: "I'm Ashish Dhankecha, a Computer Engineering student and systems builder in Surat. Through Ashish Labs, I design and ship local SLM runtimes, autonomous agent architectures, and full-stack web applications end-to-end — with strict type safety, measured latency, and zero-bloat infrastructure.",
  education: {
    degree: "Bachelor of Engineering in Computer Engineering",
    institution: "SSASIT, Surat · Gujarat Technological University",
    timeline: "2024–2028",
    location: "Surat, Gujarat, India",
    focus: [
      "Operating Systems",
      "Computer Architecture",
      "Distributed Systems",
      "Discrete Mathematics",
    ],
  },
  volunteering: {
    org: "Open-Source & Hackathon Systems Builder",
    role: "Systems Architect & Technical Writer",
    startDate: "2024 — Present",
    summary:
      "Documenting post-mortems, architectural decision records, and air-gapped AI prototypes openly across Ashish Labs and Smart India Hackathon sprints.",
    verificationUrl: "https://github.com/Ashish-Dhankecha",
  },
  contact: {
    email: "ashishdhankecha256@gmail.com",
    github: "https://github.com/Ashish-Dhankecha",
    linkedin: "https://www.linkedin.com/in/ashish-dhankecha",
    labs: "https://lab.ashishdhankecha.com",
  },
};

export const PROJECTS: PortfolioProject[] = [
  {
    id: "aeon-cognitive-os",
    title: "ÆON Cognitive OS",
    classification: "Open-Source",
    liveUrl: "https://lab.ashishdhankecha.com/aeon",
    previewImage: "/previews/aeon.png",
    repoUrl: "https://github.com/Ashish-Dhankecha",
    repoLabel: "GitHub",
    featured: true,
    summary:
      "A 28-package autonomous AI operating system built from first principles with zero circular dependencies. Combines episodic memory gatekeepers, sandboxed tool execution, and quantized local SLM inference with strict AST invariant checks.",
    role: "Sole Architect & Systems Engineer — Designed the 28-package uv workspace, memory gatekeeper, and eval harness.",
    schematic: [
      {
        stage: "Edge",
        label: "CLI & Voice Runtime",
        detail: "Streaming input parser with bounded token budgets",
      },
      {
        stage: "Core",
        label: "Cognitive Kernel",
        detail: "28 acyclic packages + llama.cpp Q4_K_M inference",
      },
      {
        stage: "Ops",
        label: "WAL State & AST Guards",
        detail: "SQLite WAL persistence + invariant verification",
      },
    ],
    highlights: [
      "Reduced end-to-end turn latency from 32.8s to 5.4s via systematic inference profiling",
      "Enforced zero dependency cycles across all 28 workspace packages with automated AST guards",
      "Built destructive-test database interlocks and behavioral evals before shipping cognition loops",
      "Replaced external daemon dependencies with direct in-process llama.cpp GGUF bindings",
    ],
    architectureLayers: [
      {
        layer: "01 · Interface & Perception",
        responsibility: "Normalizes text, voice, and workspace context into typed event frames.",
      },
      {
        layer: "02 · Memory Gatekeeper (CMMU)",
        responsibility: "Filters noise before persistence and retrieves bounded episodic context.",
      },
      {
        layer: "03 · Inference & Routing",
        responsibility: "Dispatches quantized sub-2B/7B local SLMs via llama.cpp with cancellation safety.",
      },
      {
        layer: "04 · Verification & Sandboxing",
        responsibility: "Runs AST invariant checks and isolates tool calls inside bounded sandboxes.",
      },
    ],
    stack: ["Python", "llama.cpp", "PyTorch", "SQLite WAL", "Docker", "uv"],
  },
  {
    id: "sih26117-workbench",
    title: "SIH26117 Sovereign Workbench",
    classification: "Prototype",
    liveUrl: "https://lab.ashishdhankecha.com/sih",
    previewImage: "/previews/sih.png",
    repoUrl: null,
    repoLabel: "Private Sprint Repo",
    summary:
      "Confidential on-premise AI developer workbench engineered during an intensive 1-day Smart India Hackathon sprint. Executes local Qwen SLMs inside isolated Docker sandboxes to audit engineering compliance and SOPs with zero external network egress.",
    role: "Lead Systems & AI Engineer — Built offline model orchestration, pgvector retrieval, and container isolation.",
    schematic: [
      {
        stage: "Edge",
        label: "Local Workbench UI",
        detail: "Air-gapped audit console with zero external requests",
      },
      {
        stage: "Core",
        label: "Qwen 2.5 + pgvector",
        detail: "Offline semantic retrieval against compliance SOPs",
      },
      {
        stage: "Ops",
        label: "Docker Sandbox",
        detail: "0-byte network egress with ephemeral container boundaries",
      },
    ],
    highlights: [
      "Verified 0 bytes of external network egress during full compliance audit runs",
      "Executed local Qwen 2.5 quantized models alongside pgvector hybrid search on-premise",
      "Isolated all tool execution inside ephemeral Docker containers with strict filesystem mounts",
    ],
    architectureLayers: [
      {
        layer: "01 · Air-Gapped Ingestion",
        responsibility: "Chunks and embeds internal SOP documents locally without cloud APIs.",
      },
      {
        layer: "02 · Hybrid Vector Store",
        responsibility: "Combines PostgreSQL relational metadata with pgvector similarity search.",
      },
      {
        layer: "03 · Local SLM Reasoner",
        responsibility: "Generates structured compliance findings using offline Qwen 2.5 weights.",
      },
      {
        layer: "04 · Container Boundary",
        responsibility: "Enforces network-disabled Docker sandboxes for deterministic tool execution.",
      },
    ],
    stack: ["Python", "Qwen 2.5", "Docker", "PostgreSQL", "pgvector", "Linux"],
  },
];

export const CLIENT_SERVICES: ClientService[] = [
  {
    index: "01",
    category: "Web & Product Engineering",
    title: "Full-Stack Next.js Applications",
    tagline:
      "Production-grade web apps engineered with App Router, strict TypeScript, and clean database schemas.",
    deliverables: [
      "Responsive Next.js + TypeScript frontend",
      "Typed API routes & PostgreSQL/SQLite schema",
      "SEO, security headers & deployment setup",
    ],
    subject: "Full-Stack Next.js Application Inquiry",
  },
  {
    index: "02",
    category: "AI & Local Inference",
    title: "Sovereign & Local AI Systems",
    tagline:
      "Private, low-latency AI workflows running quantized SLMs on your own hardware or air-gapped VPC.",
    deliverables: [
      "Quantized model selection & latency benchmarks",
      "llama.cpp / Qwen runtime integration",
      "Zero-egress Docker sandbox configuration",
    ],
    subject: "Sovereign / Local AI System Inquiry",
  },
  {
    index: "03",
    category: "Agentic Workflows",
    title: "Autonomous Agent Architectures",
    tagline:
      "Reliable multi-step tool-calling agents with deterministic state machines, memory gates, and guardrails.",
    deliverables: [
      "Bounded state-machine & tool sandbox design",
      "Episodic memory & hybrid vector retrieval",
      "Automated behavioral eval & invariant suite",
    ],
    subject: "Autonomous Agent Architecture Inquiry",
  },
  {
    index: "04",
    category: "Backend & Data",
    title: "High-Integrity APIs & Data Pipelines",
    tagline:
      "Fast, observable backend services in Python or Node.js built for predictable latency and clean migrations.",
    deliverables: [
      "REST / streaming API with strict validation",
      "PostgreSQL / pgvector or SQLite WAL storage",
      "Structured logging & failure-mode handling",
    ],
    subject: "Backend & Data Pipeline Inquiry",
  },
  {
    index: "05",
    category: "Codebase Health",
    title: "Architecture Audits & Refactoring",
    tagline:
      "Eliminate circular dependencies, slow cold starts, and brittle glue code before scaling your team.",
    deliverables: [
      "Dependency graph & AST boundary audit",
      "Latency profiling & bottleneck removal",
      "Actionable refactor plan & test harness",
    ],
    subject: "Architecture Audit & Refactoring Inquiry",
  },
  {
    index: "06",
    category: "Rapid Prototyping",
    title: "Technical MVPs & Proof-of-Concepts",
    tagline:
      "Go from technical spec to a working, measurable prototype with real evals instead of throwaway demos.",
    deliverables: [
      "Scoped architecture & milestone plan",
      "Working end-to-end deployed prototype",
      "Clean handoff docs & next-phase roadmap",
    ],
    subject: "Technical MVP / Prototype Inquiry",
  },
];

// 40 real tools/languages/frameworks split into two 20-item strands for the 3D DNA Double-Helix
export const STRAND_A: StackItem[] = [
  { name: "Python", iconKey: "siPython" },
  { name: "TypeScript", iconKey: "siTypescript" },
  { name: "Next.js", iconKey: "siNextdotjs" },
  { name: "React", iconKey: "siReact" },
  { name: "Tailwind CSS", iconKey: "siTailwindcss" },
  { name: "PyTorch", iconKey: "siPytorch" },
  { name: "Node.js", iconKey: "siNodedotjs" },
  { name: "FastAPI", iconKey: "siFastapi" },
  { name: "PostgreSQL", iconKey: "siPostgresql" },
  { name: "SQLite", iconKey: "siSqlite" },
  { name: "Docker", iconKey: "siDocker" },
  { name: "Linux", iconKey: "siLinux" },
  { name: "Git", iconKey: "siGit" },
  { name: "GitHub", iconKey: "siGithub" },
  { name: "Rust", iconKey: "siRust" },
  { name: "C++", iconKey: "siCplusplus" },
  { name: "Redis", iconKey: "siRedis" },
  { name: "GraphQL", iconKey: "siGraphql" },
  { name: "Prisma", iconKey: "siPrisma" },
  { name: "Vercel", iconKey: "siVercel" },
];

export const STRAND_B: StackItem[] = [
  { name: "JavaScript", iconKey: "siJavascript" },
  { name: "HTML5", iconKey: "siHtml5" },
  { name: "CSS", iconKey: "siCss" },
  { name: "uv", iconKey: "siUv" },
  { name: "Pydantic", iconKey: "siPydantic" },
  { name: "Hugging Face", iconKey: "siHuggingface" },
  { name: "Ollama", iconKey: "siOllama" },
  { name: "pnpm", iconKey: "siPnpm" },
  { name: "Anthropic", iconKey: "siAnthropic" },
  { name: "Google Gemini", iconKey: "siGooglegemini" },
  { name: "Fastify", iconKey: "siFastify" },
  { name: "Express", iconKey: "siExpress" },
  { name: "Nginx", iconKey: "siNginx" },
  { name: "Ubuntu", iconKey: "siUbuntu" },
  { name: "Arch Linux", iconKey: "siArchlinux" },
  { name: "Bash", iconKey: "siGnubash" },
  { name: "Pytest", iconKey: "siPytest" },
  { name: "ESLint", iconKey: "siEslint" },
  { name: "Prettier", iconKey: "siPrettier" },
  { name: "Cloudflare", iconKey: "siCloudflare" },
];

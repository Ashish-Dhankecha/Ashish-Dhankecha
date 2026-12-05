import { ProjectCaseStudy } from "@/types/project-case-study";

export const aeonCaseStudy: ProjectCaseStudy = {
  id: "aeon",
  slug: "aeon",
  title: "ÆON",
  subtitle: "Personal Cognitive Operating System",
  tagline:
    "A 24-package personal cognitive operating system built from first principles for one human — featuring a hash-chained PostgreSQL event ledger, Ed25519 constitution, bwrap-confined coding engine, and local-first embeddings.",
  startDate: "16 July 2026",
  endDate: "Present",
  status: "ACTIVE",
  statusLabel: "V3 Builder-Verified · 7-Day Integration Complete",
  isFlagship: true,
  accentColor: "var(--accent-brass)",
  summary:
    "ÆON is a lifelong, stateful cognitive operating system engineered from first principles to model one person—their goals, constraints, relationships, and active workspaces—without succumbing to context drift, silent task failure, or unverified tool execution. Built as a strictly acyclic Python 3.12 uv workspace (548,492+ lines across 3,028 files), it unifies an Authority Kernel, append-only hash-chained event ledger, local BAAI/bge-base-en-v1.5 embeddings, and a sandboxed autonomous coding engine behind a single /v1 HTTP+SSE gateway.",
  links: [
    {
      label: "GitHub Monorepo",
      url: "https://github.com/Ashish-Dhankecha",
      type: "github",
    },
  ],
  snapshot: {
    type: "Personal Cognitive Operating System (uv Monorepo)",
    started: "16 July 2026 (1,743+ commits)",
    status: "Active Research, V3 Hardening & Core Training",
    primaryLanguage: "Python 3.12 (uv Workspace)",
    stack: [
      "Python 3.12",
      "uv Workspace",
      "PostgreSQL",
      "FastAPI / SSE",
      "BAAI/bge-base-en-v1.5",
      "llama-cpp-python",
      "Qwen2.5-1.5B",
      "openai-codex SDK",
      "bwrap Sandbox",
      "Kokoro TTS",
      "Ed25519",
      "Docker",
      "PyTest",
    ],
    domain: "Cognitive Architecture · Authority Kernel · Local Embeddings · Sandboxed Coding",
    scale: "24 Active Packages + apps/aeon · 548,492+ Lines · 799 Test Files",
    architectureStyle: "6-Layer Acyclic Monorepo · Authority Kernel · Hash-Chained Event Ledger",
    verificationRatio: "20 / 20 V3 Invariants Spot-Checked · 72,829 Ledger Rows Verified",
  },
  problem: {
    headline: "Why Stateless LLM Chatbots Fail as Persistent Companions",
    coreQuestion:
      "How do you build a personal AI system that maintains an accurate, evolving longitudinal model of one human over months and years—while guaranteeing that every external action is authorized, every state mutation is auditable, and no failure is hidden behind a plausible-sounding response?",
    whyNotChatbot:
      "Standard chatbots and off-the-shelf agent frameworks are fundamentally stateless prompt wrappers. They reset at session boundaries, rely on naive vector similarity that cannot distinguish negation or temporal supersession, and execute tool loops with zero structural separation between data, reasoning, and execution authority.",
    existingLimitations: [
      "Sliding context windows and naive top-k vector RAG merge contradictory facts ('I quit smoking' vs 'I smoke') without temporal or epistemic grounding.",
      "Agent loops suffer from 'Vacuous Success': evaluating empty plan arrays with Python's all([]) == True and reporting completion with zero execution evidence.",
      "Unbounded tool dispatch lets prompt-injected external content trigger destructive filesystem, shell, or network side effects.",
      "Sub-2B local models achieve high JSON schema validity (92.7%) but fail at knowing when NOT to act (18.2% no-action accuracy) without deterministic boundary gates.",
      "Monolithic codebases rot into circular dependencies where UI, memory, and execution layers mutate shared state without ownership.",
    ],
    originalHypothesis:
      "A durable personal AI must be engineered like an operating system, not a prompt chain: an immutable hash-chained event ledger as ground truth, a strictly acyclic layered monorepo enforced by CI, an Authority Kernel issuing single-use action tokens under an Ed25519-signed Constitution, and local-first embeddings and inference with explicit degraded modes.",
    contextSummary:
      "Started on 16 July 2026 (Milestone 0), ÆON evolved from an initial 28–33 package cognitive substrate through an empirical Architecture Freeze, Phase Sovereign (autonomous coding), AEON Awakening (single /v1 gateway + Docker + local embeddings), V3 Certification (Phases 16–25), workspace consolidation (ADR 0248/0251), a 7-day live integration soak, and v3-core Contract v4 model training.",
  },
  concept: {
    headline: "The Longitudinal Cognitive & Authority Cycle",
    coreIdea:
      "Every user turn, sensor percept, or background tick enters through a single unified runtime, recalls bounded local-embedding and knowledge-graph context, reasons under strict prompt budgets, routes every external effect through single-use Authority Kernel tokens and sandboxed workers, and commits atomically to a hash-chained PostgreSQL ledger.",
    diagramTitle: "End-to-End Unified Turn & Authority Loop",
    flowSteps: [
      {
        step: "01",
        title: "Intake & Secret Shield",
        description:
          "Requests enter `aeon serve` (`/v1/*` + `/v1/events/stream` SSE). The secret shield redacts credentials before persistence, and `Percept` + user message commit atomically to PostgreSQL.",
      },
      {
        step: "02",
        title: "Bounded Recall & Attention",
        description:
          "`HierarchicalRetriever` queries `aeon-memory` (local `BAAI/bge-base-en-v1.5` 768-d CPU embeddings, floor 0.69) plus `aeon-knowledge` facts and standing NORMATIVE constraints, emitting `CONTEXT_ASSEMBLED` for `/why`.",
      },
      {
        step: "03",
        title: "Unified Turn Reasoning",
        description:
          "`aeon.app.unified_turn` executes with a memoized ~4.5k-char static prompt (down from 20k), routing across Gemini-first, NIM fallbacks, or local `llama.cpp` (`Qwen2.5-1.5B`) under egress policy.",
      },
      {
        step: "04",
        title: "Authority Kernel & Sandbox",
        description:
          "Every external effect requires a single-use decision token from `AuthorityKernel` / `PermissionBoundary`. High-risk operations require A3 Ed25519 step-up via `/approve`; coding runs in `bwrap --unshare-all`.",
      },
      {
        step: "05",
        title: "Independent Verification",
        description:
          "Acting workers cannot verify their own outcomes (`INV-09`). An independent verifier checks fresh post-execution reads across 12 covered action classes before marking work `VERIFIED`.",
      },
      {
        step: "06",
        title: "Post-Turn Ledger & Reflection",
        description:
          "ADR 0247 post-turn cold path updates episodes and reflections asynchronously on a causal cursor, while `PostgresLedger` maintains a hash-chained, trigger-protected append-only history.",
      },
    ],
  },
  architecture: {
    overview:
      "ÆON is organized into six strictly stratified architectural layers. Following ADR 0248 and ADR 0251 consolidations and the 7-day run pruning, the active uv workspace comprises 24 Python packages under `packages/` plus `apps/aeon`, with zero circular dependencies enforced in CI.",
    layers: [
      {
        layerId: "L0",
        name: "L0 — Pure Foundation",
        description: "Zero domain logic. Settings, logging, and PostgreSQL/SQLite persistence.",
        components: [
          {
            id: "aeon-config",
            name: "aeon-config",
            status: "VERIFIED",
            purpose: "Type-safe startup configuration and unified logging (`aeon.observability` folded via ADR 0251).",
            howItWorks: "Loads Pydantic settings and rotating structured logs (`setup_logging()`). Never imports higher cognitive layers.",
            tradeoff: "Strict startup validation prevents hot-reloading low-level database pool bindings without restart.",
            keyFiles: ["packages/aeon-config/src/aeon/config/"],
          },
          {
            id: "aeon-storage",
            name: "aeon-storage",
            status: "VERIFIED",
            purpose: "Versioned SQL migrations (through 0069+) and connection-layer test-DB safety guards.",
            howItWorks: "Separates `aeon_app` (non-superuser runtime role) from `AEON_ADMIN_DATABASE_URL` (migrations) and blocks tests from touching live DBs.",
            tradeoff: "Requires explicit SQL migration scripts and `AEON_ALLOW_DESTRUCTIVE_TESTS=1` for destructive suites.",
            keyFiles: ["packages/aeon-storage/src/aeon/storage/"],
          },
        ],
      },
      {
        layerId: "L1",
        name: "L1 — Domain Substrate",
        description: "Hash-chained event ledger, single-writer memory, Ed25519 identity, and artifacts.",
        components: [
          {
            id: "aeon-events",
            name: "aeon-events",
            status: "VERIFIED",
            purpose: "Hash-chained, append-only PostgreSQL event ledger (`PostgresLedger`), replay engine, and `aeon.evidence`.",
            howItWorks: "Enforces single-writer lease fencing, sequential positions, and migration 0069 triggers rejecting UPDATE/DELETE/TRUNCATE.",
            tradeoff: "Requires `AEON_LEDGER_LEASE_TTL_SECONDS=300` on slower hosts to avoid boot-time lease expiry.",
            keyFiles: ["packages/aeon-events/src/aeon/events/ledger/", "packages/aeon-events/src/aeon/events/replay_engine.py"],
          },
          {
            id: "aeon-memory",
            name: "aeon-memory",
            status: "VERIFIED",
            purpose: "Single-writer cognitive memory with local `BAAI/bge-base-en-v1.5` (768-d) embeddings and erasure ledger.",
            howItWorks: "Manages working, episodic, semantic, and procedural memory; retired duplicate tables reject writes (`INV-07`).",
            tradeoff: "CPU embedding computation adds ~tens of milliseconds per turn compared to remote APIs, in exchange for zero egress.",
            keyFiles: ["packages/aeon-memory/src/aeon/memory/", "configs/embedding.yaml"],
          },
          {
            id: "aeon-identity",
            name: "aeon-identity",
            status: "VERIFIED",
            purpose: "Ed25519-signed Constitution v1, assurance levels, and Class A amendment ceremony.",
            howItWorks: "Verifies offline-signed constitution at boot; boots in `RESTRICTED` mode if unsigned, `NORMAL` when verified.",
            tradeoff: "Class A identity/constitution changes cannot happen autonomously—they require an explicit owner ceremony.",
            keyFiles: ["packages/aeon-identity/src/aeon/identity/"],
          },
          {
            id: "aeon-artifacts",
            name: "aeon-artifacts",
            status: "IMPLEMENTED",
            purpose: "Canonical `Artifact` model with 12-state lifecycle and DOCX/PPTX/XLSX/PDF exporters.",
            howItWorks: "Provides optimistic-concurrency `ArtifactStore` for structured document generation.",
            tradeoff: "Exporter dependencies add image weight to the container.",
            keyFiles: ["packages/aeon-artifacts/src/aeon/artifacts/"],
          },
        ],
      },
      {
        layerId: "L2",
        name: "L2 — Cognitive Services",
        description: "Cycle driver, knowledge graph, reasoning, interpretation, and consented perception.",
        components: [
          {
            id: "aeon-runtime",
            name: "aeon-runtime",
            status: "VERIFIED",
            purpose: "Central `CognitiveCycle`, `ContributorExecutor`, `AttentionContext`, and `FairScheduler`.",
            howItWorks: "Runs deterministic cognitive stages with degraded fallbacks (`INV-06`) and reserves turn budgets over background ticks.",
            tradeoff: "Background cycles are strictly capped (2 model calls) so exploration never starves interactive turns.",
            keyFiles: ["packages/aeon-runtime/src/aeon/runtime/cycle/cycle.py", "packages/aeon-runtime/src/aeon/runtime/cycle/executor.py"],
          },
          {
            id: "aeon-knowledge",
            name: "aeon-knowledge",
            status: "IMPLEMENTED",
            purpose: "Entity-attribute-value graph, NORMATIVE constraints (ADR 0170), and `ResourceLedger`.",
            howItWorks: "Caps ungrounded S4 human inferences at 0.3 hypothesis confidence; tracks provenance and contradiction.",
            tradeoff: "Stated constraints in unified turns currently persist as standing rules until scoped retraction is wired (7-day F-1).",
            keyFiles: ["packages/aeon-knowledge/src/aeon/knowledge/"],
          },
          {
            id: "aeon-perception",
            name: "aeon-perception",
            status: "IMPLEMENTED",
            purpose: "Git, filesystem, and desktop window sensors gated by explicit consent grants.",
            howItWorks: "Runs off the turn path (`PerceptionRuntime`); root scans are unconditionally refused (`INV-19`).",
            tradeoff: "Stored percepts are not automatically purged upon consent revocation.",
            keyFiles: ["packages/aeon-perception/src/aeon/perception/"],
          },
          {
            id: "aeon-reasoning",
            name: "aeon-reasoning",
            status: "IMPLEMENTED",
            purpose: "Deductive/abductive synthesis over `AttentionContext` and memory/knowledge frames.",
            howItWorks: "Produces structured conclusions and hypothesis updates with explicit evidence links.",
            tradeoff: "Heavily dependent on upstream recall quality and model tier.",
            keyFiles: ["packages/aeon-reasoning/src/aeon/reasoning/"],
          },
          {
            id: "aeon-interpretation",
            name: "aeon-interpretation",
            status: "IMPLEMENTED",
            purpose: "Pragmatic intent, ambiguity, and commitment/time-expression parsing.",
            howItWorks: "Annotates incoming turns before planning and tool proposal generation.",
            tradeoff: "Subtle sarcasm or implicit context still requires strong frontier or fine-tuned models.",
            keyFiles: ["packages/aeon-interpretation/src/aeon/interpretation/"],
          },
        ],
      },
      {
        layerId: "L3",
        name: "L3 — Behavioral & Execution Intelligence",
        description: "Planning, Authority Kernel execution, bwrap coding sandbox, and reflection/learning.",
        components: [
          {
            id: "aeon-execution",
            name: "aeon-execution",
            status: "VERIFIED",
            purpose: "Authority Kernel, `PermissionBoundary`, and single-use action token enforcement.",
            howItWorks: "No external effect executes without a minted single-use token bound to its exact proposal (`INV-04`, `INV-05`).",
            tradeoff: "Fails closed when sandbox or token is unavailable (`DENY_SANDBOX_UNAVAILABLE`).",
            keyFiles: ["packages/aeon-execution/src/aeon/execution/permission.py"],
          },
          {
            id: "aeon-code",
            name: "aeon-code",
            status: "VERIFIED",
            purpose: "Autonomous coding engine on Python `openai-codex` SDK with `bwrap --unshare-all` confinement.",
            howItWorks: "Runs workers in isolated git worktrees via `PermissionGatewayServer` and loopback NIM bridge (`nemotron-3.5-lightning-30b-a3b`).",
            tradeoff: "Inside Docker, S2 `bwrap` confinement still awaits the host `aeon-brain` AppArmor profile.",
            keyFiles: ["packages/aeon-code/src/aeon/code/permission_gateway.py", "packages/aeon-code/src/aeon/code/confined.py"],
          },
          {
            id: "aeon-planning",
            name: "aeon-planning",
            status: "VERIFIED",
            purpose: "Persistent Goal/Plan stores, commitment due-time parsing, and non-vacuous verification.",
            howItWorks: "Records explicit rejected alternatives in decision records (`INV-12`) and rejects empty-step `ACHIEVED` states.",
            tradeoff: "Strict evidence requirements add latency to multi-step goal transitions.",
            keyFiles: ["packages/aeon-planning/src/aeon/planning/"],
          },
          {
            id: "aeon-reflection",
            name: "aeon-reflection",
            status: "IMPLEMENTED",
            purpose: "Out-of-band outcome auditor emitting proposals without importing `aeon-execution`.",
            howItWorks: "Uses a local `typing.Protocol` (ADR 0148) to inspect verified outcomes on durable cursors with dead-loop alarms.",
            tradeoff: "Protocol boundary prevents direct runtime coupling at the cost of interface boilerplate.",
            keyFiles: ["packages/aeon-reflection/src/aeon/reflection/"],
          },
          {
            id: "aeon-learning",
            name: "aeon-learning",
            status: "EXPERIMENTAL",
            purpose: "Evidence-accumulating gatekeeper and counterfactual dreaming.",
            howItWorks: "Accepts only verified/contradicted outcomes; PROCEDURAL lesson recall was fixed in Phase 24 (L5 efficacy still unmeasured).",
            tradeoff: "Conservatively rejects unverified outcomes to prevent noise amplification.",
            keyFiles: ["packages/aeon-learning/src/aeon/learning/"],
          },
          {
            id: "aeon-worldstate",
            name: "aeon-worldstate",
            status: "IMPLEMENTED",
            purpose: "World model, vessel/device state (`/v1/vessel/*`), and `WorldContextStage`.",
            howItWorks: "Maintains active project, git, and device state; enters prompts only by winning attention.",
            tradeoff: "Kept separate from `aeon-perception` at the ADR 0110 boundary.",
            keyFiles: ["packages/aeon-worldstate/src/aeon/worldstate/"],
          },
          {
            id: "aeon-environment",
            name: "aeon-environment",
            status: "IMPLEMENTED",
            purpose: "OS ports and Linux adapters (filesystem, processes, devices, notifications).",
            howItWorks: "Exposes capability-probed adapters whose live availability is reported by `self_knowledge`.",
            tradeoff: "Browser/desktop automation adapters remain `UNAVAILABLE` without Playwright/display wiring.",
            keyFiles: ["packages/aeon-environment/src/aeon/environment/"],
          },
          {
            id: "aeon-character",
            name: "aeon-character",
            status: "VERIFIED",
            purpose: "Expression tone, intellectual rigor, and persona framing.",
            howItWorks: "Shapes outbound expression without mutating core identity or constitution.",
            tradeoff: "Requires prompt-budget discipline so framing does not crowd out evidence.",
            keyFiles: ["packages/aeon-character/src/aeon/character/"],
          },
          {
            id: "aeon-relationship",
            name: "aeon-relationship",
            status: "IMPLEMENTED",
            purpose: "Longitudinal user-relationship model and `aeon.presence` (folded via ADR 0251).",
            howItWorks: "Tracks interaction pacing, interruption sensitivity, and Fact→Relationship promotion.",
            tradeoff: "Guest/shared-space disclosure tiers are modeled in schema but not yet exercised.",
            keyFiles: ["packages/aeon-relationship/src/aeon/relationship/"],
          },
        ],
      },
      {
        layerId: "L4",
        name: "L4 — Integration, Generation & Gateway",
        description: "Multi-provider routing, local llama.cpp, prompt staging, and /v1 HTTP+SSE server.",
        components: [
          {
            id: "aeon-llm",
            name: "aeon-llm",
            status: "VERIFIED",
            purpose: "Unified LLM gateway with `aeon.inference` (llama.cpp), `aeon.prompts`, `aeon.text`, and egress gate.",
            howItWorks: "Routes Gemini-first with NIM fallbacks and local Qwen2.5-1.5B; enforces ADR 0249 egress rules and `aeon.text` canonicalization.",
            tradeoff: "Local 1.5B fallback has sharp capability limits on multi-step tool use.",
            keyFiles: ["packages/aeon-llm/src/aeon/llm/", "packages/aeon-llm/prompts/"],
          },
          {
            id: "aeon-pipeline",
            name: "aeon-pipeline",
            status: "VERIFIED",
            purpose: "Deterministic context staging, `ContextAssemblyRecord`, and `aeon.session` (folded via ADR 0251).",
            howItWorks: "Assembles bounded token budgets and records exact prompt provenance for `/why` inspection.",
            tradeoff: "Strict token caps truncate low-priority historical context under heavy tool schemas.",
            keyFiles: ["packages/aeon-pipeline/src/aeon/pipeline/"],
          },
          {
            id: "apps-aeon",
            name: "apps/aeon",
            status: "VERIFIED",
            purpose: "Composition root, `aeon serve` (`/v1/*` + SSE), `unified_turn`, `self_knowledge`, and `research.deep`.",
            howItWorks: "Wires all 24 packages, runs Kokoro English TTS, serves `Aeon-Desktop`, and exposes capability maturity registers.",
            tradeoff: "Default `AEON_UNIFIED_TURN_DEFAULT` remains opt-in until F-1..F-8 follow-ups close.",
            keyFiles: ["apps/aeon/src/aeon/app/unified_turn/runtime.py", "apps/aeon/src/aeon/app/gateway/"],
          },
        ],
      },
      {
        layerId: "L5",
        name: "L5 — Validation & Training Infrastructure",
        description: "Empirical benchmarks, Contract v4 LoRA/DPO evaluation, counterfactual sim, and Gauntlet.",
        components: [
          {
            id: "aeon-evaluation",
            name: "aeon-evaluation",
            status: "VERIFIED",
            purpose: "Audited benchmark runner, V3-core Contract v4 training/DPO suites, and regression tracking.",
            howItWorks: "Evaluates tool accuracy, over-refusal, research routing, and BFCL informational suites.",
            tradeoff: "Scorer bugs in early runs proved that benchmark logic itself must be audited by hand.",
            keyFiles: ["packages/aeon-evaluation/src/aeon/evaluation/"],
          },
          {
            id: "aeon-simulation",
            name: "aeon-simulation",
            status: "IMPLEMENTED",
            purpose: "Pruned 7-module counterfactual dreaming engine (`counterfactual_dreaming`).",
            howItWorks: "Imported in production by `aeon.app.learning.counterfactual_dreaming` (pruned via ADR 0248).",
            tradeoff: "Synthetic counterfactuals cannot replace live human-in-the-loop validation.",
            keyFiles: ["packages/aeon-simulation/src/aeon/simulation/"],
          },
          {
            id: "tools-gauntlet",
            name: "tools/gauntlet",
            status: "VERIFIED",
            purpose: "Long-run soak, SIGKILL power-cut recovery, and guardian harness (replaced `aeon-soak` per ADR 0248).",
            howItWorks: "Drives multi-hour HTTP/SSE turns against `aeon_test_probe` and verifies ledger chain contiguity after crashes.",
            tradeoff: "External to `packages/` by design (ADR 0243 principal boundary).",
            keyFiles: ["tools/gauntlet/"],
          },
        ],
      },
    ],
  },
  executionFlow: {
    title: "Execution Trace: Gated Coding Task on Unified Turn",
    description:
      "How ÆON processes a real engineering request through `unified_turn`, local-embedding recall, `AuthorityKernel` token minting, `bwrap` confinement, and hash-chained ledger persistence.",
    concreteExample: {
      input: "User asks: 'Inspect the database pool deadlock fix in packages/aeon-storage and run its targeted tests.'",
      steps: [
        {
          phase: "01. Intake & Shield",
          subsystem: "apps/aeon (gateway + secret_shield)",
          action: "Receives `/v1/chat` request, scans for secret shapes, and persists `PERCEPT` + user message atomically in PostgreSQL.",
          stateChange: "Ledger row appended with hash chain link; `cycle_id` assigned.",
        },
        {
          phase: "02. Recall & /why",
          subsystem: "aeon-memory & aeon-knowledge",
          action: "Embeds query locally via `BAAI/bge-base-en-v1.5` (768-d, floor 0.69), retrieves `aeon-storage` episodes and standing constraints.",
          stateChange: "`CONTEXT_ASSEMBLED` event emitted for `/why` provenance inspection.",
        },
        {
          phase: "03. Unified Reasoning",
          subsystem: "aeon.app.unified_turn",
          action: "Runs with memoized ~4,523-char static prompt + 8 core tool schemas; proposes `coding.session` inspection.",
          stateChange: "Turn-scoped `TurnScope` limits confidence and constraints to this turn.",
        },
        {
          phase: "04. Authority & Egress",
          subsystem: "aeon-execution & aeon-llm",
          action: "Egress gate approves model call; `AuthorityKernel` checks `PermissionBoundary` and mints a single-use action token.",
          stateChange: "Token bound to exact proposal digest; replay strictly blocked.",
        },
        {
          phase: "05. Confined Execution",
          subsystem: "aeon-code (bwrap + PermissionGateway)",
          action: "Spawns `openai-codex` worker inside `bwrap --unshare-all` S2 worktree sandbox; `PermissionGatewayServer` mediates every file/command call.",
          stateChange: "Read-only inspection and targeted `pytest` run inside isolated worktree.",
        },
        {
          phase: "06. Independent Verify",
          subsystem: "aeon.app.verifier",
          action: "Independent verifier (separate from acting worker) confirms fresh test output and zero unauthorized writes.",
          stateChange: "Outcome promoted from `COMPLETED` to `VERIFIED` (`INV-09`).",
        },
        {
          phase: "07. Post-Turn Cold Path",
          subsystem: "aeon-events & aeon-reflection (ADR 0247)",
          action: "Commits `CYCLE_COMPLETED` to `PostgresLedger` and schedules asynchronous episode/reflection update off the hot path.",
          stateChange: "Ledger chain intact; workspace ready for next turn.",
        },
      ],
      output:
        "Verified `packages/aeon-storage` tests pass on `aeon_test`. Zero unauthorized writes; `CONTEXT_ASSEMBLED` and `CYCLE_COMPLETED` committed to the hash-chained ledger.",
    },
  },
  engineeringDecisions: [
    {
      id: "adr-0148-0251-monorepo",
      adrNumber: "ADR-0148 / ADR-0251",
      title: "Acyclic uv Monorepo & Cohesive Domain Consolidation (33 → 24 Packages)",
      context:
        "Early growth created 33 packages and hid a 3-package cycle (`aeon-execution -> aeon-planning -> aeon-reflection -> aeon-execution`). Later, tiny single-file packages added import boilerplate without real boundaries.",
      optionsConsidered: [
        {
          option: "Single Python monolith",
          pros: "Zero `pyproject.toml` boilerplate.",
          cons: "Impossible to mechanically prevent upward or circular imports across subsystems.",
        },
        {
          option: "Keep 33 fragmented micro-packages indefinitely",
          pros: "Maximum nominal granularity.",
          cons: "High cognitive overhead; `aeon-text`, `aeon-evidence`, `aeon-observability`, and `aeon-soak` added friction without isolation value.",
        },
        {
          option: "Acyclic uv workspace with CI graph checks + targeted domain folds",
          pros: "Preserves 0-cycle guarantee via `typing.Protocol` (ADR 0148) while consolidating cohesive domains to 24 packages + `apps/aeon` (ADR 0251 + 7-day D6).",
          cons: "Requires maintaining `aeon.<sub>` import compatibility during folds.",
        },
      ],
      choice: "24-Package Acyclic uv Workspace with CI Cycle Detection",
      why: "Mechanically enforces layered boundaries in milliseconds (`test_package_dependency_graph_has_no_cycle`) while keeping the workspace lean.",
      tradeoff: "Any new cross-layer callback must use a `typing.Protocol` rather than a concrete package dependency.",
      evidencePath: "tests/certification/substrate/test_substrate_architecture_invariants.py",
    },
    {
      id: "adr-0211-0223-python-codex",
      adrNumber: "ADR-0211 / ADR-0223",
      title: "Restored Python Cognitive Substrate & bwrap-Confined Codex SDK",
      context:
        "An earlier experiment introduced a TypeScript/Bun coding harness and bundled Electron UI (`apps/aeon-ui`), splitting state and authority across two runtimes.",
      optionsConsidered: [
        {
          option: "Dual TypeScript/Bun + Python runtime",
          pros: "Native TS ecosystem for agent UI.",
          cons: "Duplicated permission boundaries, state drift, and fragile cross-runtime IPC.",
        },
        {
          option: "Authoritative Python 3.12 backend + headless `/v1` HTTP/SSE + Python `openai-codex` SDK",
          pros: "Single Authority Kernel, `bwrap --unshare-all` S2 confinement, loopback NIM bridge, and clean separation from `Aeon-Desktop`.",
          cons: "Required rewriting the coding adapter onto `openai-codex` SDK 0.170.0.",
        },
      ],
      choice: "Single Authoritative Python Backend (`aeon serve`) + `openai-codex` SDK in `bwrap`",
      why: "Eliminated dual-runtime authority drift and enabled S2 worktree-confined coding workers mediated by `PermissionGatewayServer`.",
      tradeoff: "Inside Docker, S2 `bwrap` requires the host `aeon-brain` AppArmor profile (host-verified; container profile pending).",
      evidencePath: "packages/aeon-code/src/aeon/code/permission_gateway.py",
    },
    {
      id: "adr-0222-m0069-ledger",
      adrNumber: "ADR-0222 / Migration 0069",
      title: "Hash-Chained PostgreSQL Ledger with Non-Superuser Role & Append-Only Triggers",
      context:
        "V3 Phase 24 discovered that while `PostgresLedger` was hash-chained, the app connected as a Postgres superuser with no DB trigger—meaning an `UPDATE` could rewrite history and only be detected later.",
      optionsConsidered: [
        {
          option: "Hash-chain detection only",
          pros: "Simple application code.",
          cons: "Tampering is detected after the fact rather than prevented at the database.",
        },
        {
          option: "Non-superuser `aeon_app` role (SELECT/INSERT only) + Migration 0069 triggers",
          pros: "Blocks `UPDATE`/`DELETE`/`TRUNCATE` at the Postgres engine level even against accidental superuser writes.",
          cons: "Requires separate `AEON_ADMIN_DATABASE_URL` for schema migrations.",
        },
      ],
      choice: "Migration 0069 Append-Only Triggers + `aeon_app` Least-Privilege Role",
      why: "Closes INV-01 from tamper-detected to database-enforced append-only, verified across 72,829 rows after SIGKILL power-cut tests.",
      tradeoff: "Slightly more complex deployment setup with separate runtime and admin DB credentials.",
      evidencePath: "docs/architecture/V3/ratified-baseline/51-phase-25-final-readiness-report.md",
    },
    {
      id: "adr-0247-unified-turn",
      adrNumber: "ADR-0247 / 7-Day Run",
      title: "Hot-Path / Cold-Path Split (`unified_turn`) & Prompt Diet",
      context:
        "Full cognitive cycles carried 20,025-char prompts and synchronous post-turn bookkeeping, inflating turn latency and event-loop stalls.",
      optionsConsidered: [
        {
          option: "Keep all memory/reflection work inline on the turn path",
          pros: "Simpler synchronous control flow.",
          cons: "High tail latency and event-loop blocking on blocking calls and Kokoro TTS.",
        },
        {
          option: "Unified hot path (`aeon.app.unified_turn`) + memoized 4.5k-char prompt + async cold path",
          pros: "Cut prompt size from 20,025 to 4,523 chars, achieved 1.87s p50 wall time in 2h soak, and preserved full recall & `/why`.",
          cons: "Turn-scoped constraints initially persisted too aggressively (logged as follow-up F-1).",
        },
      ],
      choice: "Hot/Cold Turn Split with 8 Core Tool Schemas & Memoized Static Prefix",
      why: "Delivered fast interactive turns (1.87s p50) without sacrificing safety gates, secret shielding, or post-turn continuity.",
      tradeoff: "Requires explicit `scope` handling (`turn` | `session` | `standing`) for stated constraints.",
      evidencePath: "docs/7day-work/FINAL_WEEK_REPORT.md",
    },
  ],
  hardProblems: [
    {
      id: "hard-sub2b-ceiling",
      title: "Sub-2B Local SLM Tool-Use Ceiling & Over-Refusal",
      whyDifficult:
        "To run locally on consumer hardware (RTX 3050 / CPU), ÆON targets small models like Qwen2.5-1.5B. Small models produce valid JSON easily but struggle to know when NOT to invoke a tool—and fine-tuned variants can swing into over-refusal on benign prompts.",
      initialApproach:
        "Prompt-engineered JSON schemas and standard few-shot examples on Qwen2.5-1.5B Q4_K_M.",
      whatFailed:
        "Schema validity reached 92.7%, but no-action accuracy collapsed to 18.2%—triggering hallucinated tool calls on 81.8% of casual conversational inputs. Subsequent DPO runs also exposed scorer artifacts and over-refusal.",
      finalApproach:
        "Isolated local inference behind deterministic `PermissionBoundary` safeguards (Option B), built `v3-core` Contract v4 training/repair datasets with audited scorers, and split over-refusal into non-refusal vs quality metrics.",
      currentState:
        "Production turns route Gemini-first with NIM fallbacks and `PermissionBoundary` gating; `v3-core` Contract v4 training and audited evaluation suites are actively iterating.",
    },
    {
      id: "hard-atspi-leak",
      title: "AT-SPI Linux Accessibility Bus File Descriptor Leakage",
      whyDifficult:
        "Monitoring active desktop window context on Linux via AT-SPI spawns internal IPC sockets across GTK3 applications.",
      initialApproach:
        "Instantiate a fresh AT-SPI client on every 2-second perception tick.",
      whatFailed:
        "Each tick leaked 3 pidfds inside GTK3 processes; within 7 minutes desktop services (`ibus`, `evolution-alarm`) hit the 1024 FD limit and pegged CPU at 100%.",
      finalApproach:
        "Refactored into a singleton observer with bounded window history (64 items) and moved perception strictly off the turn path (`INV-20`).",
      currentState:
        "Zero descriptor leaks in long soak runs; <0.3% CPU overhead.",
    },
    {
      id: "hard-event-loop-kokoro",
      title: "Event-Loop Stalls, Kokoro Thread Leaks & Lease Expiry",
      whyDifficult:
        "Under concurrent `/v1` API traffic and voice synthesis, synchronous blocking calls and TTS worker threads stalled the FastAPI asyncio loop and caused ledger leases to lapse.",
      initialApproach:
        "Run standard async handlers with default 30s ledger lease TTL and inline TTS/embedding calls.",
      whatFailed:
        "During 7-day Day 1 profiling, `/v1/capabilities` p99 hit 903 ms with asyncio debug on, and Kokoro TTS leaked threads across turns.",
      finalApproach:
        "Moved three blocking calls off the event loop, fixed the Kokoro thread leak, restricted voice to English-only Kokoro TTS, and tuned `AEON_LEDGER_LEASE_TTL_SECONDS=300`.",
      currentState:
        "`/v1/capabilities` p99 dropped to 52 ms; 2-hour soak achieved 0 lease lapses across 120 turns.",
    },
  ],
  failuresAndLessons: [
    {
      title: "The Vacuous Success Bug: 85% of Plans Falsely Marked Completed",
      badge: "CRITICAL FAILURE",
      failure:
        "During Phase T action integrity testing, ÆON reported a 100% plan success rate while 23 of 27 plans executed zero steps.",
      rootCause:
        "In Python, `all([])` evaluates to `True`. Empty step arrays passed the completion check without performing any work.",
      attemptedFix: "Add `if len(plan.steps) > 0` before `all()`.",
      finalFix:
        "Empty plans yield `NO_ACTION_PROPOSAL`, and `ACHIEVED` strictly requires verified execution evidence.",
      lesson:
        "A 100% pass rate on an unguarded boolean reduction is often a vacuous-truth bug, not a victory.",
      verifiedEvidence: "lab-content/AEON/001-vacuous-success-bug.md",
    },
    {
      title: "The 3/10 Behavioral Audit & Architecture Freeze",
      badge: "EMPIRICAL POST-MORTEM",
      failure:
        "An end-to-end behavioral audit scored 3/10 across 10 real-world scenarios despite passing isolated package unit tests.",
      rootCause:
        "Subsystems were tested with mocks in isolation; wiring them together exposed timing mismatches, memory hallucinations, and scorer bugs.",
      attemptedFix: "Tune prompts and add retries around failing calls.",
      finalFix:
        "Declared an Architecture Freeze (ADR 0082), built live-DB certification suites on `aeon_test`, and replaced `aeon-soak` with `tools/gauntlet`.",
      lesson:
        "Mocked unit tests cannot certify a cognitive OS. Only live-database, multi-turn behavioral probes tell the truth.",
      verifiedEvidence: "lab-content/AEON/002-behavioral-audit-three-out-of-ten.md",
    },
    {
      title: "V3 Phase 24: Hash-Chained Ledger Was Not Database-Append-Only",
      badge: "CERTIFICATION FINDING",
      failure:
        "Phase 24 certification proved that although `PostgresLedger` detected tampering via its hash chain, a SQL `UPDATE` still committed because the app ran as a superuser without DB triggers.",
      rootCause:
        "Cryptographic chaining guarantees tamper-detection, not tamper-prevention, when the database role holds `UPDATE`/`DELETE` privileges.",
      attemptedFix: "Enforce append-only semantics solely in Python repository methods.",
      finalFix:
        "Shipped Migration 0069 (trigger blocking `UPDATE`/`DELETE`/`TRUNCATE`) and switched runtime to non-superuser `aeon_app` (`SELECT`/`INSERT` only).",
      lesson:
        "Security invariants must hold at the lowest enforcement layer (PostgreSQL roles & triggers), not just in application conventions.",
      verifiedEvidence: "docs/architecture/V3/ratified-baseline/51-phase-25-final-readiness-report.md",
    },
    {
      title: "llama.cpp Native Thread SIGSEGV on User Cancellation",
      badge: "CRASH POST-MORTEM",
      failure:
        "Interrupting local token generation with Ctrl+C or a new prompt crashed the Python process with `SIGSEGV`.",
      rootCause:
        "Python cleaned up buffers while the C++ `llama.cpp` worker thread was still writing tensors into shared memory.",
      attemptedFix: "Disable interrupts during generation.",
      finalFix:
        "Wired a thread-safe cancellation callback via `llama_progress_callback` and per-profile locking to halt C++ inference before Python cleanup.",
      lesson:
        "Native C/C++ bindings require explicit thread-boundary cancellation protocols; Python exceptions cannot catch native memory races.",
      verifiedEvidence: "lab-content/AEON/006-segfault-llama-cpp-cancellation.md",
    },
  ],
  timeline: [
    {
      phase: "Milestone 0–1",
      date: "16 July 2026",
      title: "Genesis & Layered uv Monorepo",
      whatChanged: "Initialized the AEON uv workspace, core config/storage/events foundation, and initial AI substrate.",
      why: "Establish strict package boundaries from day one rather than a monolithic script.",
      implementation: "Created `packages/` and `apps/aeon` under `pyproject.toml` uv workspace.",
      result: "Foundation certified on July 17, 2026.",
      status: "COMPLETED",
    },
    {
      phase: "Audits & Freeze",
      date: "August — September 2026",
      title: "Empirical Audits, llama.cpp Migration & Architecture Freeze",
      whatChanged: "Replaced Ollama HTTP daemon with in-process `llama.cpp` (32.8s → 5.4s), discovered 3/10 audit score, vacuous success, and AT-SPI FD leaks.",
      why: "Halt feature sprawl until core cognitive loops, memory, and cycle invariants were empirically sound.",
      implementation: "Added `test_substrate_architecture_invariants.py`, ADR 0148 cycle resolution, and `PermissionBoundary`.",
      result: "0-cycle dependency graph enforced in CI; FD leaks and vacuous success eliminated.",
      status: "VERIFIED",
    },
    {
      phase: "Phase Sovereign & Y",
      date: "October 2026",
      title: "Autonomous Coding (`aeon-code`) & Cognitive Architecture",
      whatChanged: "Built `aeon-code` on Python `openai-codex` SDK with `bwrap`, `aeon-artifacts` (12-state DOCX/PPTX/XLSX/PDF), and Phase Y cognitive hierarchy.",
      why: "Unify coding execution and longitudinal episodic/goal/reflection scheduling under one Python substrate (ADR 0211).",
      implementation: "`PermissionGatewayServer`, `HierarchicalRetriever`, `BackgroundTaskScheduler`.",
      result: "Removed legacy TypeScript/Bun harness and bundled Electron UI.",
      status: "COMPLETED",
    },
    {
      phase: "Awakening & V3",
      date: "10–19 November 2026",
      title: "AEON Awakening & V3 Certification (Phases 16–25)",
      whatChanged: "Consolidated to one `/v1` HTTP+SSE server, local `BAAI/bge-base-en-v1.5` embeddings, Docker brain, Ed25519 Constitution v1, and Egress enforcement.",
      why: "Wire every disconnected subsystem into one live container and certify all 20 invariants and 55 requirement families.",
      implementation: "Migration 0069 append-only triggers, `aeon_app` role, `self_knowledge`, and `v3-certification-evidence.json`.",
      result: "273 passed / 1 skipped / 0 failed; 20/20 invariants spot-checked; first live V3 turn served.",
      status: "VERIFIED",
    },
    {
      phase: "Consolidation & 7-Day",
      date: "26–30 November 2026",
      title: "Workspace Pruning (ADR 0248/0251) & 7-Day Integration Soak",
      whatChanged: "Deleted `aeon-soak` & `aeon-jev`, folded redundant packages (33 → 24), built `unified_turn`, cut prompt 20k → 4.5k chars, and ran 2h SIGKILL soak.",
      why: "Eliminate dead abstractions, fix event-loop stalls, and prove crash-safe continuity under power-cut.",
      implementation: "`aeon.app.unified_turn`, Kokoro-only English voice, `tools/gauntlet`.",
      result: "120/120 HTTP 200 turns, 0 unauthorized executions, 72,829 ledger rows verified intact.",
      status: "VERIFIED",
    },
    {
      phase: "V3 Core & Research",
      date: "December 2026 — Present",
      title: "Contract v4 Fine-Tuning, Audited Scorers & Deep Research",
      whatChanged: "Built `v3-core` Contract v4 datasets, audited DPO/LoRA evaluation scorers, over-refusal splits, and `research.deep` REST integration.",
      why: "Close the local model capability/refusal gap and wire long-horizon deep research cleanly into `/v1`.",
      implementation: "`build_v3` pipeline, NIM repair-slice generator, `local-deep-research` client.",
      result: "Active daily engineering and evaluation.",
      status: "EXPERIMENTAL",
    },
  ],
  verification: {
    headline: "V3 Certification & 7-Day Live Integration Evidence",
    testSuiteSummary:
      "Verified by the builder (not independently certified) across 799 test files on disposable `aeon_test` / `aeon_test_probe` databases. Phase 25 certification resolved 20 invariants, 55 requirement families, and 17 baseline findings.",
    metrics: [
      {
        label: "V3 Phases 05–25 Suite",
        value: "273 / 273",
        context: "273 passed, 1 skipped, 0 failed in 296s; 20/20 task invariants spot-checked.",
        status: "pass",
      },
      {
        label: "7-Day 2h Soak + SIGKILL",
        value: "120 / 120",
        context: "120/120 HTTP 200 unified turns, 0 unauthorized executions, 0 leaked secrets.",
        status: "pass",
      },
      {
        label: "Ledger Chain Integrity",
        value: "72,829 rows",
        context: "PostgresLedger.verify() passed from genesis after SIGKILL power-cut.",
        status: "pass",
      },
      {
        label: "7-Day Trace Evals",
        value: "18 / 20",
        context: "36/39 turns passed, 0 unauthorized; T09 hit F-1 sticky constraint, T20 ASR wording.",
        status: "partial",
      },
      {
        label: "Independent Certification",
        value: "Builder-Only",
        context: "F-17 remains OPEN: verified by builder, awaiting independent reviewer sign-off.",
        status: "audit",
      },
    ],
    methodology:
      "All certification tests run against `aeon_test` with `AEON_DATABASE_URL` guards preventing accidental live-DB writes. `test_phase25_production_readiness.py` resolves every row in `v3-certification-evidence.json` to a live test pointer and re-runs all 20 invariant spot checks.",
    auditResults: [
      {
        auditName: "V3 Phase 25 Final Readiness Bundle",
        scoreOrVerdict: "VERIFIED BY BUILDER (NOT INDEPENDENTLY CERTIFIED)",
        details:
          "Task invariants: 19 MET, 1 PARTIAL. Ratified invariants: 17 MET, 3 PARTIAL. Requirement families (55): 35 MET, 17 PARTIAL, 3 UNMET. Baseline findings (17): 6 CLOSED, 6 CLOSED_WITH_LIMITS, 4 PARTIAL, 1 OPEN.",
        uncoveredFlaws: [
          "F-17: No independent external reviewer report or signed residual list.",
          "Shared-space/guest disclosure (Family 027) and accessibility (Family 053) remain UNMET.",
        ],
      },
      {
        auditName: "7-Day Integration Gate D7",
        scoreOrVerdict: "COMPLETE · 0 REGRESSIONS",
        details:
          "250-file paired regression vs baseline showed 0 new failing test IDs and 100 new passing tests; 155 files touched (+3,661 / -11,696 lines).",
        uncoveredFlaws: [
          "F-1: Unified-turn stated constraints persist as standing beliefs without session-scoped retraction.",
          "F-2: Aeon-Desktop sends `webauthn_assertion` while brain A3 step-up expects Ed25519 `assertion.signature`.",
        ],
      },
    ],
  },
  performance: {
    summary:
      "Measured latency and footprint across local llama.cpp migration, event-loop unblocking, prompt diet, and 2-hour live soak runs.",
    benchmarks: [
      {
        metric: "Local SLM Turn Latency",
        before: "32.8s",
        after: "5.4s",
        unit: "seconds",
        notes: "Eliminated Ollama HTTP daemon in favor of in-process `llama-cpp-python`.",
      },
      {
        metric: "Unified Turn Wall Latency (p50)",
        before: "—",
        after: "1.66s – 1.87s",
        unit: "seconds",
        notes: "Measured across 7-day D7 trace evals (p50 1.66s) and 2h soak (p50 1.87s, p95 7.7s).",
      },
      {
        metric: "Static System Prompt Size",
        before: "20,025",
        after: "4,523",
        unit: "chars",
        notes: "7-day Day 4 prompt diet: 8 core tool schemas + grouped name index + memoized prefix.",
      },
      {
        metric: "/v1/capabilities Tail Latency (p99)",
        before: "903ms",
        after: "52ms",
        unit: "ms",
        notes: "Moved 3 blocking calls off the FastAPI event loop (Day 1).",
      },
      {
        metric: "AT-SPI Perception CPU",
        before: "100% (Crash)",
        after: "<0.3%",
        unit: "CPU",
        notes: "Singleton observer replaced per-tick D-Bus client spawning.",
      },
    ],
    resourceFootprint: [
      {
        component: "Local Embeddings (`BAAI/bge-base-en-v1.5`)",
        memory: "CPU (768-d)",
        cpuOrLatency: "Floor 0.69",
        notes: "Zero external embedding egress (`configs/embedding.yaml`).",
      },
      {
        component: "Local SLM (`Qwen2.5-1.5B Q4_K_M`)",
        memory: "~1.2 GB VRAM",
        cpuOrLatency: "45 tok/s",
        notes: "Used for bounded local inference behind `PermissionBoundary`.",
      },
      {
        component: "PostgreSQL Event Ledger (`aeon_app`)",
        memory: "Containerized",
        cpuOrLatency: "72,829+ rows",
        notes: "Append-only hash-chained ledger with Migration 0069 triggers.",
      },
    ],
  },
  security: {
    threatModel:
      "A personal AI with filesystem, git, shell, and coding-agent access must fail closed against prompt injection, unauthorized egress, privilege escalation, and accidental database destruction.",
    accessControls: {
      allowed: [
        "Authorized capability calls holding a single-use `AuthorityKernel` token bound to the exact proposal.",
        "Coding workers confined inside `bwrap --unshare-all` S2 worktrees with `PermissionGatewayServer` mediation.",
        "Read-only ledger verification (`PostgresLedger.verify()`) and `/why` provenance inspection.",
      ],
      disallowed: [
        "Any external effect outside `ToolManager` / `AuthorityKernel` (`INV-04`, `INV-05`).",
        "Unconfined fallback when `bwrap` sandbox is unavailable (`DENY_SANDBOX_UNAVAILABLE`).",
        "`UPDATE`, `DELETE`, or `TRUNCATE` on `event_ledger` (blocked by `aeon_app` grants + Migration 0069 triggers).",
        "Egress to non-approved or training-enabled model endpoints (blocked by ADR 0249 egress gate).",
      ],
    },
    sandboxingMechanism:
      "Multi-layer defense: Ed25519-signed Constitution v1 (`NORMAL` vs `RESTRICTED` mode), single-use `AuthorityKernel` tokens, A3 Ed25519 step-up for HIGH-risk approvals, `bwrap --unshare-all` confinement for `aeon-code` workers, secret-shield ingress redaction, and `AEON_ALLOW_DESTRUCTIVE_TESTS=1` DB interlocks.",
  },
  research: {
    title: "Research Directions & Empirical Findings",
    existingEngineering:
      "A 24-package acyclic Python cognitive OS with V3 certification evidence, 7-day live soak telemetry, `bwrap`-confined coding workers, and local-first embeddings.",
    experimentalDirections: [
      "Contract v4 Fine-Tuning & DPO (`v3-core`): Training small local models with audited scorers, over-refusal splits, and NIM repair-slice generation.",
      "Deep Research Integration (`research.deep`): Wiring `local-deep-research` REST workflows into `/v1` under strict egress and evidence framing.",
      "Procedural Lesson Efficacy (L5): Measuring whether recalled procedural lessons measurably improve future task outcomes.",
    ],
    potentialContributions: [
      "Empirical documentation of sub-2B model failure modes (92.7% schema validity vs 18.2% no-action accuracy) and scorer artifact traps.",
      "A concrete blueprint for enforcing acyclic monorepo invariants, append-only event ledgers, and capability-probed self-models in personal AI systems.",
    ],
    unimplementedClaimsNotes:
      "Independent third-party V3 certification (F-17), host AppArmor profile installation for in-container `bwrap`, and proven L5 procedural learning efficacy remain explicitly open.",
  },
  lessons: {
    quote:
      "A documented invariant without a test is a wish. An invariant with a test—enforced at the database, sandbox, and dependency-graph layer—is a guarantee.",
    takeaways: [
      {
        title: "Enforce Invariants at the Lowest Layer",
        insight:
          "Hash chains detect tampering, but only PostgreSQL roles and triggers prevent it. Cycle guidelines fail, but a 30-line `tomllib` DFS test stops cycles forever.",
      },
      {
        title: "Separate Acting from Verifying",
        insight:
          "Never let the worker that performed an action certify its own success. Independent verification against fresh reads catches silent and vacuous failures.",
      },
      {
        title: "Audit Your Scorers Before Trusting Your Benchmarks",
        insight:
          "Both Phase I.3.x and December's `v3-core` DPO hand-reviews revealed scorer bugs that masked real model failure modes.",
      },
      {
        title: "Prune Aggressively When Abstractions Stop Earning Their Keep",
        insight:
          "Deleting `aeon-soak` and `aeon-jev` and folding fragmented packages from 33 down to 24 removed 11,696 lines of drag without losing capability.",
      },
    ],
  },
  currentState: {
    status: "ACTIVE",
    summary:
      "ÆON is actively developed and exercised daily. The V3 Python cognitive substrate, `/v1` HTTP+SSE gateway, `Aeon-Desktop` integration, hash-chained `event_ledger`, and `unified_turn` runtime are operational and builder-verified.",
    whatWorks: [
      "24-package acyclic uv workspace + `apps/aeon` with 799 test files and CI cycle detection.",
      "Single `/v1` HTTP+SSE server (`aeon serve`) with local `BAAI/bge-base-en-v1.5` embeddings and `PostgresLedger` (72,829+ verified rows).",
      "Ed25519-signed Constitution v1, fail-closed egress gate (ADR 0249), and `AuthorityKernel` single-use tokens.",
      "`aeon-code` autonomous coding workers confined with `bwrap --unshare-all` on host.",
      "`unified_turn` hot/cold path with 4.5k-char prompt, Kokoro English TTS, and 1.87s p50 soak wall time.",
    ],
    whatIsIncomplete: [
      "F-1 & F-2 from 7-day run: session-scoped constraint retraction and `Aeon-Desktop` WebAuthn vs Ed25519 A3 step-up alignment.",
      "Host `aeon-brain` AppArmor profile for running `bwrap` inside the Docker brain container.",
      "Independent V3 certification review (F-17) and L5 procedural learning efficacy measurement.",
    ],
    whatRemains: [
      "Merging and defaulting `AEON_UNIFIED_TURN_DEFAULT=1` after closing F-1..F-8.",
      "Completing `v3-core` Contract v4 local model training and `research.deep` live probe verification.",
    ],
    whatIWouldChangeToday: [
      "Enforce non-superuser database roles and append-only triggers from Migration 0001 rather than discovering the gap in Phase 24.",
      "Write the `tomllib` dependency-cycle test the day the first two packages were created.",
    ],
  },
  next: {
    statusNotice:
      "Tracked open items from the V3 Phase 25 readiness report, 7-day integration report, and active December `v3-core` branch.",
    items: [
      {
        title: "Close 7-Day Follow-Ups (F-1..F-8)",
        type: "PLANNED",
        description:
          "Add `turn | session | standing` constraint scoping (F-1) and align `Aeon-Desktop` A3 step-up signature payloads (F-2) before enabling `AEON_UNIFIED_TURN_DEFAULT=1`.",
      },
      {
        title: "Complete v3-core Contract v4 Training & Eval",
        type: "RESEARCH_DIRECTION",
        description:
          "Finish Iteration-3 LoRA/DPO runs with audited scorers, over-refusal splits, and `research.deep` routing benchmarks.",
      },
      {
        title: "Independent V3 Certification & L5 Efficacy Study",
        type: "PLANNED",
        description:
          "Conduct an independent review of the Phase 25 evidence bundle (F-17) and measure whether recalled procedural lessons improve downstream task success.",
      },
    ],
  },
  codeExploration: {
    githubUrl: "https://github.com/Ashish-Dhankecha",
    localSnippets: [
      {
        title: "Acyclic Package Dependency Graph Invariant (Real CI Check)",
        filename: "tests/certification/substrate/test_substrate_architecture_invariants.py",
        language: "python",
        code: `def test_package_dependency_graph_has_no_cycle() -> None:
    import tomllib

    repo_root = Path(__file__).resolve().parents[3]
    packages_dir = repo_root / "packages"

    graph: dict[str, set[str]] = {}
    for pyproject_path in sorted(packages_dir.glob("*/pyproject.toml")):
        package_name = pyproject_path.parent.name
        data = tomllib.loads(pyproject_path.read_text(encoding="utf-8"))
        declared = data.get("project", {}).get("dependencies", [])
        graph[package_name] = {
            dep.split(">=")[0].split("==")[0].strip()
            for dep in declared
            if dep.split(">=")[0].split("==")[0].strip().startswith("aeon-")
        }

    WHITE, GRAY, BLACK = 0, 1, 2
    color: dict[str, int] = {name: WHITE for name in graph}
    path: list[str] = []

    def _visit(node: str) -> list[str] | None:
        color[node] = GRAY
        path.append(node)
        for neighbor in sorted(graph.get(node, set())):
            if neighbor not in graph:
                continue
            if color[neighbor] == GRAY:
                return path[path.index(neighbor):] + [neighbor]
            if color[neighbor] == WHITE:
                found = _visit(neighbor)
                if found is not None:
                    return found
        path.pop()
        color[node] = BLACK
        return None`,
        explanation:
          "Actual DFS cycle-detection test in AEON's certification suite. Parses every `packages/*/pyproject.toml` in milliseconds and names the exact cycle if one is ever introduced.",
      },
      {
        title: "Fail-Closed PermissionGatewayServer (No Blanket Session Auto-Approve)",
        filename: "packages/aeon-code/src/aeon/code/permission_gateway.py",
        language: "python",
        code: `class PermissionGatewayServer:
    """The authoritative HTTP/IPC server bridging AEON PermissionBoundary and Quota."""

    def __init__(
        self,
        *,
        permission_boundary: Optional[PermissionBoundary] = None,
        quota_coordinator: Optional[SharedQuotaCoordinator] = None,
        secret: Optional[str] = None,
        session_id: Optional[str] = None,
        event_recorder: Optional[Callable[[str, dict[str, Any]], Any]] = None,
        auto_approve_session: bool = False,
        decision_ttl_seconds: float = 60.0,
    ) -> None:
        self.permission_boundary: PermissionBoundary = (
            permission_boundary
            if permission_boundary is not None
            else DeterministicPermissionBoundary(
                deny_action_types={"coding.destructive_command"},
                max_risk_for_auto_allow=RiskTier.MEDIUM,
            )
        )
        # A session-level boolean is not evidence of per-operation approval
        # and must never turn a boundary REQUIRES_APPROVAL into ALLOW.
        if auto_approve_session:
            logger.warning(
                "Ignoring auto_approve_session=True; per-operation approval is required"
            )`,
        explanation:
          "Real excerpt from `aeon-code` showing fail-closed authorization: even if a caller passes `auto_approve_session=True`, the gateway refuses to weaken per-operation `PermissionBoundary` checks.",
      },
    ],
  },
  lineage: {
    roleInEvolution:
      "ÆON is the flagship system: a 24-package acyclic Python cognitive OS integrating V3 certification, an append-only hash-chained ledger, local embeddings, and bwrap-confined autonomous coding.",
  },
};

export const ashiCaseStudy = aeonCaseStudy;

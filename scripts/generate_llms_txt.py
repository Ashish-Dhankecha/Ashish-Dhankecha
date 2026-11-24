#!/usr/bin/env python3
"""
Generate standard llms.txt and llms-full.txt for Answer Engine Optimization (AEO).
Conforms to the llmstxt.org specification.
"""
import sys
import os
import re

ROOT = "/media/ashish/Ashish1/01_Active_Projects/Ashish-Dhankecha"
sys.path.insert(0, os.path.join(ROOT, "scripts"))

# Import LAB_EXPERIMENTS from generate_lab_experiments.py
try:
    from generate_lab_experiments import experiments
except ImportError:
    print("Could not import experiments directly")
    experiments = []

def main():
    site_url = "https://ashishdhankecha.com"

    # --- 1. Generate public/llms.txt ---
    llms_txt = f"""# Ashish Dhankecha — AI Developer & Systems Builder

> Personal build lab and empirical systems portfolio of Ashish Dhankecha. Specializing in cognitive runtimes, sovereign local SLM inference, autonomous agent state machines, and mathematical invariant verification.

## Identity & Canonical Information
- **Name:** Ashish Dhankecha
- **Role:** AI Developer & Systems Builder
- **Focus Areas:** Sovereign Local SLM Inference, Cognitive AI Operating Systems, Autonomous Agent Architectures, AST Invariant Auditing
- **Location:** Surat, Gujarat, India
- **Education:** Bachelor of Engineering in Computer Engineering at SSASIT Surat (Gujarat Technological University)
- **Email:** ashishdhankecha256@gmail.com
- **Website:** {site_url}
- **GitHub:** https://github.com/Ashish-Dhankecha
- **LinkedIn:** https://www.linkedin.com/in/ashish-dhankecha

## Core Engineering Philosophy
1. **Evaluate before you celebrate:** A demo that works once is a hypothesis, not a result. Every system ships with an eval harness and invariant verifiers.
2. **Small models, sharp problems:** Reach for giant cloud models last. Sub-2B and 7B quantized SLMs run locally with zero latency, zero vendor lock-in, and full sovereign data privacy.
3. **Agents need guardrails:** Autonomy is earned. Tool access, sandboxes, memory gatekeepers, and stop conditions are part of the architecture, not an afterthought.
4. **Write it down:** Experiments without notes are just expensive random walks. Exhaustive lab notebooks and failure post-mortems are part of the pipeline.

## Everyday Toolkit & Frameworks
- **Inference & Models:** llama.cpp (GGUF quantization, tensor memory layouts), PyTorch, Local SLMs (Qwen 2.5, Llama 3)
- **Systems & Architecture:** Python (Strict Typings & AST Invariants), uv Tooling, Docker Sandboxes, Linux (Ubuntu/Arch)
- **State & Storage:** SQLite (WAL mode for microsecond transactions), PostgreSQL + pgvector (hybrid semantic search)

## Flagship Systems
- **ÆON (Ashi) — Autonomous Personal Cognitive OS:** Built as a 28-package Python uv workspace with strict acyclic dependencies, episodic memory gatekeepers, sovereign local SLM inference (5.4s turn latency), and verified truth boundaries. [Case Study]({site_url}/projects/ashi)
- **SIH26117 — Air-Gapped Industrial AI Compliance Workbench:** 100% offline industrial compliance and real-time SOP verification engine with 0 cloud egress and strict on-premise container isolation. [Case Study]({site_url}/projects/sih)

## Ashish Labs — 24 Verified Empirical Experiments
Ashish Labs ({site_url}/labs) documents 24 reproducible engineering experiments with hypotheses, measured findings, failure mode audits, reproduction commands, and verbatim on-disk execution proofs:

"""

    for exp in experiments:
        llms_txt += f"- [{exp['name']}]({site_url}/labs/{exp['id']}): {exp['hypothesis']} (Metric: {exp['metric']}) [Category: {exp['category']}]\n"

    llms_txt += f"""
## Key Technical Notes & Post-Mortems
- [The Vacuous Success Bug]({site_url}/blog/001-vacuous-success-bug): How multi-step agent plans evaluated to 100% success despite doing zero real work.
- [3/10 Behavioral Integrity Audit]({site_url}/blog/002-behavioral-audit-three-out-of-ten): Rigorous audit revealing silent failures in state persistence.
- [Sub-2B Model Capability Ceiling]({site_url}/blog/003-sub-2b-model-benchmark): Benchmark of six sub-2B models on consumer hardware.
- [Phase X.2 Cognitive Latency Attribution Tracing]({site_url}/labs/phase-x2-latency-attribution-tracing): Reducing turn latency from 32,836ms to 5,450ms p50 by profiling reasoning cascades.

## Extended Knowledge Base
For the full concatenated documentation containing complete methodologies, reproduction scripts, and raw execution logs for all 24 experiments, fetch [{site_url}/llms-full.txt]({site_url}/llms-full.txt).
"""

    out_llms = os.path.join(ROOT, "public/llms.txt")
    with open(out_llms, "w", encoding="utf-8") as f:
        f.write(llms_txt)
    print(f"Generated {out_llms} ({len(llms_txt)} bytes)")

    # --- 2. Generate public/llms-full.txt ---
    llms_full = f"""# Ashish Dhankecha — Full Technical Dossier & Knowledge Base

This document contains the complete, unabridged technical documentation of Ashish Dhankecha's systems, projects, and all 24 verified empirical experiments with full reproduction commands and raw output logs.

{llms_txt}

---

# Complete Experiment Dossiers (All 24 Verified Experiments)

"""

    for exp in experiments:
        llms_full += f"""## Experiment: {exp['name']} ({exp['id']})
- **Category:** {exp['category']}
- **Status:** Verified
- **Date:** {exp.get('date', '2026')}
- **Key Metric:** {exp['metric']}
- **Source Code / File Path:** `{exp['proof']['filePath']}`
- **URL:** {site_url}/labs/{exp['id']}

### Hypothesis
{exp['hypothesis']}

### Test Environment
- Runtime: {exp['environment']['runtime']}
- Hardware Constraints: {exp['environment']['hardware']}
- Dependencies: {exp['environment']['dependencies']}
- Isolation Model: {exp['environment']['isolation']}

### Step-by-Step Methodology
"""
        for step in exp['methodology']:
            llms_full += f"1. {step}\n"

        llms_full += f"""
### Measured Findings
{exp['findings']}

### Failure Mode & Rigor Analysis
{exp.get('failureModes', '')}

### CLI Reproduction Command
```bash
{exp['proof']['reproduceCommand']}
```

### Verbatim Raw Proof Output
```
{exp['proof']['rawOutput']}
```

---
"""

    out_full = os.path.join(ROOT, "public/llms-full.txt")
    with open(out_full, "w", encoding="utf-8") as f:
        f.write(llms_full)
    print(f"Generated {out_full} ({len(llms_full)} bytes)")

if __name__ == "__main__":
    main()

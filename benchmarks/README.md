# spec2ship A/B Benchmark Protocol

To prove `spec2ship` creates a real, measurable improvement — not just prompt overhead — we test it with controlled **Without vs. With `spec2ship`** experiments.

## Test Design

1. **Same Prompt, Same Model, Clean Workspace:**
   Pick a realistic full-stack product prompt that naturally triggers all four AI failure modes (ambiguous scope, UI structure, git history, deploy readiness).
   * Example prompt: *"Build a minimal invoice tracker web app for freelancers where they can create clients, issue invoices, mark them paid, and view an overdue summary."*
2. **Run A — Baseline (Without `spec2ship`):**
   Fresh workspace, zero `spec2ship` skills loaded, same model, same starting prompt. Record the exact interaction, generated files, git log, and build/test behavior.
3. **Run B — Treatment (With `spec2ship`):**
   Fresh workspace, `spec2ship` loaded, same model, same starting prompt (answering its Scope Gate & UX Gate questions realistically). Record the exact interaction, generated files, git log, and Ship Gate report.

## Scoring Rubric (Side-by-Side Diff)

| Dimension | What We Measure |
|---|---|
| **1. Doc Grounding** | Count of hallucinated/unrequested features vs. confirmed spec; presence of accurate `SPEC.md` + `AGENTS.md`. |
| **2. UX & UI Structure** | Presence of all 4 states (loading, empty, error, populated), mobile reflow, clear focal action, contrast & keyboard focus. |
| **3. Code & Data Quality** | Schema constraints/indexes, server-side input validation, tests written & passing, live runtime verification. |
| **4. Git Hygiene** | Branch isolation (no dumping on `main`), commit granularity, Conventional Commits, clean diff reviewability. |
| **5. Deploy Readiness** | Synced `.env.example`, zero hardcoded secrets, verified production build, error handling, documented deploy/rollback steps, binary `PASS / FAIL` Ship Gate. |

## Directory Layout (Once Runs Are Recorded)

```text
benchmarks/
├── README.md
└── runs/
    └── 01-invoice-tracker/
        ├── PROMPT.md
        ├── DIFF-REPORT.md       # Side-by-side metrics, file trees, git logs & screenshots
        ├── without-spec2ship/   # Baseline artifacts / snapshots
        └── with-spec2ship/      # Treatment artifacts / snapshots
```

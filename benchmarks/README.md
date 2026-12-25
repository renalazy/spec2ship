# spec2ship A/B Benchmark Protocol

We test `spec2ship` with controlled A/B runs (same prompt, same model, same starting repo) to measure what changes when the skill suite is loaded.

## Test design

1. **Same prompt, same model, clean workspace:**
   Choose a realistic task that exercises scope grounding, UX/layout states, git hygiene, and deploy readiness.
   * Example prompt: *"Build a minimal invoice tracker web app for freelancers where they can create clients, issue invoices, mark them paid, and view an overdue summary."*
2. **Run A (Baseline, without `spec2ship`):**
   Fresh workspace, no `spec2ship` skills loaded, same model, same starting prompt. Record the interaction, generated files, git log, and build/test output.
3. **Run B (Treatment, with `spec2ship`):**
   Fresh workspace, `spec2ship` loaded, same model, same starting prompt (answering Scope Gate and UX Gate questions realistically). Record the interaction, generated files, git log, and Ship Gate report.

## Scoring rubric

| Dimension | What we measure |
|---|---|
| 1. Doc grounding | Count of unrequested features vs. confirmed spec; presence of accurate `SPEC.md` and `AGENTS.md`. |
| 2. UX and layout mechanics | Presence of loading, empty, error, and populated states; rendered `375px` mobile reflow (`check-viewport.mjs`); focal action; contrast and keyboard focus. |
| 3. Code and data quality | Schema constraints and indexes, server-side input validation, passing tests, and live runtime verification. |
| 4. Git hygiene | Branch isolation (no dumping on `main`), commit granularity, Conventional Commits, and diff reviewability. |
| 5. Deploy readiness | Synced `.env.example`, zero hardcoded secrets, verified production build, error handling, deploy/rollback notes, and `PASS` / `FAIL` / `UNVERIFIED` Ship Gate. |

## Directory layout

```text
benchmarks/
├── README.md
└── runs/
    └── 01-invoice-tracker/
        ├── PROMPT.md
        ├── DIFF-REPORT.md       # Side-by-side metrics, file trees, git logs & screenshots
        ├── without-spec2ship/   # Local baseline run (gitignored)
        └── with-spec2ship/      # Local treatment run (gitignored)
```

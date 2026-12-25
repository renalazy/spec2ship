# spec2ship

**Phase-gated product engineering for AI coding agents — from grounded spec to verified deploy.**

`spec2ship` is a practical workflow guardrail for developers who want AI coding sessions to stay organized and trustworthy across four recurring failure modes:

1. **Hallucinated PRDs & drifted docs** — specs full of features you never asked for, or existing docs that contradict the actual codebase.
2. **Missing UX states & broken mobile layouts** — screens built only for a happy desktop state that break on `375px` viewports or omit loading, empty, and error recovery.
3. **Messy git history** — files dumped untracked onto `main` with unreviewable diffs and no verification proof.
4. **"Works on localhost" deploys** — missing `.env.example` keys, hardcoded fallback secrets, unverified production starts, and no rollback plan.

Instead of vague advice, `spec2ship` enforces **40 numbered rules (`S-01`–`D-08`)**, an executable rendered viewport check ([check-viewport.mjs](./skills/spec2ship-ui/scripts/check-viewport.mjs)), and honest **`PASS / FAIL / UNVERIFIED`** gates (unrun checks are never marked `PASS`).

> **Scope note:** `spec2ship` enforces engineering discipline, UX mechanics (flows, 4 states, accessibility, rendered viewport checks), git hygiene, and deploy readiness. It does **not** dictate visual taste or replace dedicated aesthetic/motion design skills — pair it with your preferred design skills when visual craft matters.

---

## Install

Works with Antigravity, Claude Code, Cursor, Codex, Gemini CLI, Windsurf, Cline, and any agent supporting the open `SKILL.md` standard.

```bash
# Install the full suite globally (recommended)
npx skills add <your-username>/spec2ship -g

# Or install a single module for a specific pain point
npx skills add <your-username>/spec2ship -g --skill spec2ship-scope
npx skills add <your-username>/spec2ship -g --skill spec2ship-ui
npx skills add <your-username>/spec2ship -g --skill spec2ship-build
npx skills add <your-username>/spec2ship -g --skill spec2ship-git
npx skills add <your-username>/spec2ship -g --skill spec2ship-ship
```

---

## How to Use It (No Giant Prompts Needed)

`spec2ship` runs **Step 0: Silent Repo Recon** first — it inspects your folder before asking a single question and automatically adapts to new projects, existing repos, or resumed sessions.

### 1. Start a New Project (Greenfield)

```text
/spec2ship I want to build an invoice tracker for freelancers
```

The agent drives the full lifecycle one gate at a time:
1. **Scope Gate** (`spec2ship-scope`) — Interviews and grills you, writes `SPEC.md` + `AGENTS.md` (separating *Confirmed* items from *Proposed Defaults*), and **pauses for approval before writing code**.
2. **UX Gate** (`spec2ship-ui`) — Maps user flows, layout hierarchy (text wireframe), and empty/loading/error/mobile states before styling, and **pauses for sign-off**.
3. **Git & Plan** (`spec2ship-git`) — Breaks the spec into small vertical slices and cuts clean feature branches (never dumping onto `main`).
4. **Data & Build Gates** (`spec2ship-build` + `spec2ship-ui`) — Locks schema/migrations/API contracts first, then builds slice by slice with tests, UI craft, and live runtime checks.
5. **Git Gate** (`spec2ship-git`) — Runs real lint/typecheck/test/build verification, reviews diffs against `SPEC.md`, and prepares clean Conventional Commits & PRs.
6. **Ship Gate** (`spec2ship-ship`) — Verifies `.env.example`, secrets hygiene, production build, security/perf/a11y, rollback notes, and product launch metadata → outputs a binary **`PASS / FAIL` Ship Gate report**.

### 2. Work on an Existing Project (Brownfield)

`spec2ship` detects existing code, reads your real stack, git history, and conventions, and **never overwrites your architecture**.

* **Add a feature safely:**
  ```text
  /spec2ship add team invitations and role permissions
  ```
  Runs a feature-scoped interview (`docs/specs/YYYY-MM-DD-team-invitations.md`), maps only new/changed UI states, cuts `feat/team-invitations`, runs migrations & tests, and performs a delta Ship Gate.

* **Adopt `spec2ship` into an existing repo:**
  ```text
  /spec2ship adopt this repo
  ```
  Audits the real codebase, writes a grounded `AGENTS.md` from actual files/scripts, and flags existing drift (stale PRDs, missing `.env.example`, uncommitted work on `main`).

* **Target a single pain point directly:**
  * `/spec2ship-scope` — Re-sync drifted `SPEC.md` / `PRD.md` / `AGENTS.md` back to actual code.
  * `/spec2ship-ui` — Audit an awkward screen's structure, flow, states, and UI craft.
  * `/spec2ship-build` — Design schema/contracts first, debug a bug systematically, or verify a live build.
  * `/spec2ship-git` — Untangle messy branches, split large diffs into atomic commits, or prep a PR.
  * `/spec2ship-ship` — Run the binary `PASS / FAIL` deploy & launch gate before pushing to prod.

### 3. Resume Across Sessions (New or Existing)

Because state lives in real repo files (`AGENTS.md`, `SPEC.md` / `docs/specs/...`, and `git` history) instead of chat memory, open a fresh session anytime and run:

```text
/spec2ship continue
```

---

## Modular Suite Overview

| Skill | Phases Covered | Rule IDs | Hard Gate |
|---|---|---|---|
| **`spec2ship`** | All 7 phases (Master Orchestrator) | Step 0 Recon + Gate Routing | Enforces gate order & cross-session resume |
| **`spec2ship-scope`** | Phase 1: Scope, Grounded Docs & Visual Direction | `S-01` – `S-08` | **Scope Gate** — No code until `SPEC.md` + `AGENTS.md` approved |
| **`spec2ship-ui`** | Phases 1b & 4b: UX Structure, States & Viewport Check | `U-01` – `U-08` + `check-viewport.mjs` | **UX Gate** — Flows, 4 states & real rendered `375px`/`768px`/`1280px` check (`PASS` / `FAIL` / `UNVERIFIED`) |
| **`spec2ship-build`** | Phases 3, 4 & 5: Data, Vertical Slices, TDD & Debug | `B-01` – `B-08` | **Data Gate** + **Slice Gate** — Schema first; every slice verified live |
| **`spec2ship-git`** | Phases 2 & 6: Plan, Branches, Review & Merge | `G-01` – `G-08` | **Git Gate** — Branch-per-slice, proof before "done", clean PRs |
| **`spec2ship-ship`** | Phases 5 & 7: Deploy Readiness & Product Launch | `D-01` – `D-08` | **Ship Gate** — Binary `PASS / FAIL` production & launch report |

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the complete 40-rule reference.

---

## Standalone First, Plays Well With Specialists

`spec2ship` is **100% standalone** — every rule, template, and gate works with zero other skills installed.

If your environment also has domain-specialist skills installed (framework performance, database tuning, motion craft, Playwright E2E, SEO, GitHub CLI, live docs), `spec2ship` automatically lets those specialists handle deep domain details while enforcing the phase gates.

### Inspiration & Recommended Companion Ecosystem
* [obra/superpowers](https://github.com/obra/superpowers) — Disciplined brainstorming, planning, TDD, and verification workflows
* [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop) — Numbered rulebooks and binary `PASS / FAIL` delivery gates
* [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) & [vercel/next.js](https://github.com/vercel/next.js) — React/Next.js performance and Web Interface Guidelines
* [supabase/agent-skills](https://github.com/supabase/agent-skills) — PostgreSQL schema, indexing, and query best practices
* [emilkowalski/skills](https://github.com/emilkowalski/skills) — UI polish, motion, and mobile-native craft

---

## Before vs. After Benchmarks (Greenfield + Brownfield)

We ran two controlled A/B tests (identical prompt, model, runtime, and starting git repo) — **Without `spec2ship`** vs. **With `spec2ship`**.

### Benchmark 01 — Greenfield App (*Freelancer Invoice Tracker*)
| Check | Without `spec2ship` | With `spec2ship` |
|---|---|---|
| Hallucinated / unrequested features | **5** (multi-currency, notes, search, hard deletes) | **0** (6 grilling questions + `[Proposed Default]` tags) |
| Grounded `SPEC.md` + `AGENTS.md` | None | `SPEC.md` + 44-line `AGENTS.md` (synced per slice) |
| Rendered `375px` viewport check (`check-viewport.mjs`) | **FAIL** (`+385px` overflow, 11 small targets, `13px` input, `404` favicon) | Caught `86×15px` button + duplicate mobile date → fixed to **PASS** (`0px` overflow, all targets `>= 44px`) |
| Skeletons, Error Retry, `44px` touch, `prefers-reduced-motion` | `0/4` | `4/4` |
| Unsafe `innerHTML` calls in frontend JS | `8` | `0` (`58` `textContent` updates) |
| Versioned SQL migrations + fail-fast env + CSP headers | `0/3` | `3/3` |
| Git history | `0` commits, `0` branches (dumped untracked on `main`) | `4` feature branches merged `--no-ff`, Conventional Commits |
| `.env.example`, `Dockerfile`, SEO/OG metadata, Ship Gate | `0/4` | `4/4` (verified `PASS`) |

*(Note: Both Benchmark 01 runs used plain utilitarian HTML because the neutral test agent had no visual/aesthetic design skills loaded — `spec2ship-ui` verifies layout mechanics, states, and accessibility, not visual taste.)*

Full evidence & rendered screenshots: [benchmarks/runs/01-invoice-tracker/DIFF-REPORT.md](./benchmarks/runs/01-invoice-tracker/DIFF-REPORT.md)

### Benchmark 02 — Brownfield Existing Repo + Doc Drift (*Team Notes v0.4 → Pin Note*)
| Check | Without `spec2ship` | With `spec2ship` |
|---|---|---|
| Brownfield Drift Audit before editing `PRD.md` | Unilaterally deleted 4 claims without asking | Full **S-08 Drift Report** catching all 6 false claims + 5 undocumented features + XSS + secret, confirmed before editing |
| API surface discipline | Invented 3 overlapping pin endpoints + `npm run dev` + `0.5.0` bump | 1 confirmed `PATCH /api/notes/:id/pin` endpoint, zero sprawl |
| Composite DB index + `CHECK` constraint + security headers | `0/3` | `3/3` |
| UI states (`skeleton`, `retry`, `44px`, `:focus-visible`, `reduced-motion`) | `0/5` | `5/5` |
| In-process test suite in strict offline sandbox | Failed (`EPERM connect 127.0.0.1`) | Passed (`9/9` in `85ms`) |
| Git history | `0` commits, `0` branches (`9` dirty files on `main`) | `3` atomic Conventional Commits on `feat/pin-note-and-deploy-hygiene` (`main` untouched) |

Full evidence & git graphs: [benchmarks/runs/02-brownfield-drift/DIFF-REPORT.md](./benchmarks/runs/02-brownfield-drift/DIFF-REPORT.md) (see [benchmarks/README.md](./benchmarks/README.md) for the test protocol).

---

## License

MIT — see [LICENSE](./LICENSE).

---
name: spec2ship
description: >-
  End-to-end, phase-gated product engineering orchestrator for building websites,
  web apps, mobile apps, and APIs cleanly from idea to production deploy. Use when
  starting a new project (greenfield), adding a non-trivial feature to an existing
  codebase (brownfield), adopting structured engineering workflows into a repo, or
  resuming an in-progress build across sessions ("continue", "next slice"). Enforces
  grounded specs (no hallucinated PRDs), UX structure before styling, vertical-slice
  git hygiene, live verification, and a binary PASS/FAIL Ship Gate.
---

# spec2ship — Phase-Gated Product Engineering

Guide any software project from initial idea to verified production deployment
through **7 phases** and **5 hard gates** without hallucinated specs, broken UX
structure, chaotic git history, or "works on localhost" deployments.

---

## Step 0 — Silent Repo Recon (Mandatory First Step)

Before asking the user a single question, inspect the workspace (`ls`, manifest
files, `AGENTS.md`, `SPEC.md` or `docs/specs/`, `git status`, `git log -n 5`)
and classify the session into one of four modes:

1. **Greenfield (New Project):** Empty workspace or minimal scaffold (`README`/`.git` only).
   → Run the full 7-phase pipeline from **Phase 1**.
2. **Brownfield Feature (Existing Repo + Feature Request):** Existing source code &
   dependencies detected.
   → Never overwrite existing architecture or re-ask what the codebase already answers.
   → Run a **Feature-Scoped Pipeline**: grounded feature spec (`docs/specs/YYYY-MM-DD-<slug>.md`)
     → delta UX Gate (if UI changes) → feature branch → schema/build/tests → delta Ship Gate.
3. **Brownfield Adopt (`adopt` / first-time setup):** User wants to bring an existing
   repo under `spec2ship`.
   → Audit actual stack, folders, scripts, git conventions, and deploy files → generate
     a grounded `AGENTS.md` from [AGENTS.template.md](./resources/AGENTS.template.md)
     and report any real drift (stale docs, missing `.env.example`, dirty default branch).
4. **Cross-Session Resume (`continue` / `next slice`):** Active `SPEC.md` (or
   `docs/specs/...`) and `AGENTS.md` already exist.
   → Read `AGENTS.md`, active spec, `git status`, and recent commits → announce the
     current phase/slice in 2 lines and continue from the exact next gate.

---

## The 7-Phase Pipeline & Hard Gates

Execute phases in order. Skip a gate **only** when its underlying concern does not
exist (e.g., skip UX Gate for a headless CLI/API; skip Data Gate for a stateless
static site).

| Phase | Owner Module | Mandatory Output | Hard Gate |
|---|---|---|---|
| **1. Scope, Grounded Docs & Visual Direction** | `spec2ship-scope` | `SPEC.md` (or feature spec) + `AGENTS.md` | **Gate 1 — Scope Gate:** Zero product code, scaffolding, or package installs until user approves `SPEC.md` and `AGENTS.md`. |
| **1b. UX Structure & Design Blueprint** | `spec2ship-ui` | Screen flows, text wireframes, 4 UI states, design tokens | **Gate 2 — UX Gate:** Layout hierarchy and empty/loading/error/mobile states approved before UI coding or styling. |
| **2. Plan & Git Workspace** | `spec2ship-git` | Ordered vertical-slice plan + clean feature branch (`feat/...`) | Never dump feature work onto `main`/`master`. |
| **3. Data, Schema & Contracts** | `spec2ship-build` | Schema, indexes, constraints, migrations & API contracts | **Gate 3 — Data Gate:** Data model and server trust boundaries locked before wiring UI. |
| **4. Build in Vertical Slices** | `spec2ship-build` + `spec2ship-ui` | Working end-to-end slice (data → API → UI → tests) | One small vertical slice at a time; reuse existing code first. |
| **5. Debug, Test & Audit** | `spec2ship-build` + `spec2ship-ship` | Passing tests, root-cause fixes, live runtime check, a11y/perf/security pass | **Gate 4 — Slice Gate:** Every slice must pass real lint, typecheck, tests, and live runtime check before starting the next slice. |
| **6. Review, Git Hygiene & Merge** | `spec2ship-git` | Verified command output, spec-backed diff review, Conventional Commits, PR summary | **Gate 5 — Git Gate:** Evidence before completion; explicit user consent before push/merge. |
| **7. Deploy & Product Launch** | `spec2ship-ship` | `.env.example`, zero secrets, prod build, rollback note, SEO/copy/launch check | **Gate 6 — Ship Gate:** Mandatory binary **`PASS / FAIL`** report using [GATE-REPORT.template.md](./resources/GATE-REPORT.template.md). |

---

## Modular Delegation & Standalone Guarantee

* **Sibling modules:** When `spec2ship-scope`, `spec2ship-ui`, `spec2ship-build`,
  `spec2ship-git`, or `spec2ship-ship` are installed in the environment, invoke the
  owning module for each phase so its full 8-rule checklist applies. If a user
  installed only the core `spec2ship` skill, enforce the gate rules in the table
  above directly.
* **Specialist interoperability:** `spec2ship` has zero hard third-party
  dependencies. If the user's environment has domain-specialist skills or tools
  installed (e.g., framework performance, PostgreSQL tuning, design/motion craft,
  Playwright E2E, SEO, GitHub CLI, or live documentation MCPs), let those specialists
  handle deep domain execution while `spec2ship` enforces the phase order and Hard Gates.

---

## Core Non-Negotiables (Across Every Phase)

1. **Zero hallucinated docs:** Never invent unrequested features or silent assumptions.
   Tag every spec item `[Confirmed]` or `[Proposed Default]` using
   [SPEC.template.md](./resources/SPEC.template.md).
2. **Keep docs in lockstep:** Whenever scope, routes, env vars, or commands change
   mid-build, update `SPEC.md` and `AGENTS.md` in the same branch.
3. **Never fake verification:** Never claim a build, test, viewport layout, or
   fix works without actually running the command/check and inspecting real output.
   If a check cannot run in the current environment, mark it **`UNVERIFIED`** —
   never `PASS`.
4. **Never stall on tiny tasks:** If the user asks for a trivial one-line fix (e.g.,
   "change button label to Save"), do not force a multi-gate ceremony — make the
   change, verify it, and move on.
5. **Explicit user control:** Pause for approval at **Scope Gate**, **UX Gate**,
   and before any remote git push, destructive command, or deployment action.

---

## Templates

* [AGENTS.template.md](./resources/AGENTS.template.md) — Lean project truth created right after Phase 1.
* [SPEC.template.md](./resources/SPEC.template.md) — Grounded spec separating confirmed requirements from proposed defaults.
* [GATE-REPORT.template.md](./resources/GATE-REPORT.template.md) — Final binary `PASS / FAIL` Ship Gate report.

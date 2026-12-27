---
name: spec2ship
description: >-
  End-to-end, phase-gated product engineering orchestrator for building websites,
  web apps, mobile apps, and APIs cleanly from idea to production deploy. Use when
  starting a new project (greenfield), adding a non-trivial feature to an existing
  codebase (brownfield), adopting structured engineering workflows into a repo, or
  resuming an in-progress build across sessions ("continue", "next slice"). Enforces
  grounded specs (no hallucinated PRDs), UX structure before styling, vertical-slice
  git hygiene, live verification, and a PASS/FAIL/UNVERIFIED Ship Gate.
---

# spec2ship: Phase-gated product engineering

Run software work from initial scope to verified deployment across 7 phases and 6 hard gates so specs stay grounded, UI states and mobile viewports are checked, git branches stay clean, and deploy requirements are verified before shipping.

## Step 0: Silent repo recon

Before asking the user any questions, inspect the workspace (`ls`, manifests, `AGENTS.md`, `SPEC.md` or `docs/specs/`, `git status`, `git log -n 5`) and pick the matching mode:

1. **Greenfield (new project):** Empty folder or minimal scaffold (`README`/`.git` only). Run the full 7-phase pipeline from Phase 1.
2. **Brownfield feature (existing repo + feature request):** Source code and dependencies already exist. Never overwrite existing architecture or re-ask what the codebase answers. Run a feature-scoped pipeline: grounded feature spec (`docs/specs/YYYY-MM-DD-<slug>.md`), delta UX Gate (if UI changes), feature branch, schema/build/tests, and delta Ship Gate.
3. **Brownfield adopt (`adopt` / first-time setup):** Audit the real stack, folders, scripts, git conventions, and deploy files. Write a grounded `AGENTS.md` from [AGENTS.template.md](./resources/AGENTS.template.md) and report actual drift (stale docs, missing `.env.example`, dirty default branch).
4. **Cross-session resume (`continue` / `next slice`):** Active `SPEC.md` (or `docs/specs/...`) and `AGENTS.md` already exist. Read them along with `git status` and recent commits, summarize the current phase or slice in two lines, and continue at the next gate.

## The 7-phase pipeline and hard gates

Run phases in order. Skip a gate only when its underlying concern does not exist (for example, skip the UX Gate for a headless CLI/API, or skip the Data Gate for a stateless static site).

| Phase | Owner module | Mandatory output | Hard gate |
|---|---|---|---|
| 1. Scope, grounded docs, direction | `spec2ship-scope` | `SPEC.md` (or feature spec) + `AGENTS.md` | **Gate 1 (Scope Gate):** No product code, scaffolding, or package installs until the user approves `SPEC.md` and `AGENTS.md`. |
| 1b. UX structure and wireframe | `spec2ship-ui` | Screen flows, interactive HTML lo-fi wireframe (or Figma frames), 4 UI states, design tokens | **Gate 2 (UX Gate):** Visual wireframe proportions and loading/empty/error/mobile states approved before UI coding or styling. |
| 2. Plan and git workspace | `spec2ship-git` | Ordered vertical-slice plan + feature branch (`feat/...`) | Never commit feature work directly onto `main`/`master`. |
| 3. Data, schema, and contracts | `spec2ship-build` | Schema, indexes, constraints, migrations, API contracts | **Gate 3 (Data Gate):** Data model and server trust boundaries locked before wiring UI. |
| 4. Build in vertical slices | `spec2ship-build`, `spec2ship-ui` | Working end-to-end slice (data → API → UI → tests) | Build one vertical slice at a time; reuse existing code first. |
| 5. Debug, test, and audit | `spec2ship-build`, `spec2ship-ship` | Passing tests, root-cause fixes, live runtime and viewport check, a11y/perf/security pass | **Gate 4 (Slice Gate):** Each slice passes lint, typecheck, tests, and live verification before starting the next slice. |
| 6. Review, git hygiene, and merge | `spec2ship-git` | Real command output, fresh-context adversarial code review (`G-06`), Conventional Commits, PR summary | **Gate 5 (Git Gate):** Evidence before completion; zero unresolved Critical/Important review findings; explicit user consent before push or merge. |
| 7. Deploy and product launch | `spec2ship-ship` | `G-06` review passed, `.env.example`, zero secrets, prod build, rollback note, launch checks | **Gate 6 (Ship Gate):** `PASS` / `FAIL` / `UNVERIFIED` report using [GATE-REPORT.template.md](./resources/GATE-REPORT.template.md). |

## Modular delegation and standalone use

* **Sibling modules:** When `spec2ship-scope`, `spec2ship-ui`, `spec2ship-build`, `spec2ship-git`, or `spec2ship-ship` are installed, invoke the owning module for each phase so its full 8-rule checklist runs. If only the core `spec2ship` skill is installed, enforce the gates in the table above directly.
* **Specialist interoperability:** `spec2ship` has no hard third-party dependencies. If domain-specialist skills or tools are installed (framework performance, PostgreSQL tuning, visual/motion craft, Figma MCP, Playwright E2E, dedicated code-review skills, SEO, GitHub CLI, or live documentation MCPs), let them handle domain specifics while `spec2ship` enforces phase order and gates.

## Core non-negotiables

1. **No hallucinated docs:** Do not invent unrequested features or silent assumptions. Tag every spec item `[Confirmed]` or `[Proposed Default]` using [SPEC.template.md](./resources/SPEC.template.md).
2. **Keep docs in sync:** Whenever scope, routes, env vars, or commands change mid-build, update `SPEC.md` and `AGENTS.md` in the same branch.
3. **Never fake verification:** Never claim a build, test, viewport layout, or fix works without running the command or check and inspecting real output. If a check cannot run in the current environment, mark it `UNVERIFIED`, never `PASS`.
4. **Skip ceremony on tiny edits:** For a trivial one-line fix (such as renaming a button label), skip the multi-gate loop, make the edit, verify it, and report back.
5. **Explicit user control:** Pause for approval at the Scope Gate, the UX Gate, and before any remote git push, destructive command, or deployment action.

## Templates

* [AGENTS.template.md](./resources/AGENTS.template.md): Lean project truth created right after Phase 1.
* [SPEC.template.md](./resources/SPEC.template.md): Grounded spec separating confirmed requirements from proposed defaults.
* [GATE-REPORT.template.md](./resources/GATE-REPORT.template.md): Ship Gate report (`PASS` / `FAIL` / `UNVERIFIED`).

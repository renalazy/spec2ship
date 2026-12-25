---
name: spec2ship-scope
description: >-
  Grounded project scoping, proportional grilling, zero-hallucination SPEC.md and
  AGENTS.md authoring, and brownfield documentation drift sync. Use when starting
  a new app or feature, when PRDs/specs/design docs feel bloated or hallucinated,
  when adopting structured rules into an existing codebase, or when reconciling
  drifted docs against real code.
---

# spec2ship-scope — Grounded Discovery & Zero-Hallucination Docs

Turn vague ideas into tight, truthful specs and lean `AGENTS.md` files — without
inventing features nobody asked for and without letting documentation drift away
from the real codebase.

---

## Rules (`S-01` – `S-08`)

### S-01 — Recon Before Questions
Inspect the workspace first (`ls`, manifests, existing `AGENTS.md`, `SPEC.md`,
`README.md`, `git log -n 10`). Never ask the user a question the repository
already answers. On existing repos, ground every statement in observed files.

### S-02 — Proportional Grilling (Diverge → Stress-Test → Lock)
Run an interactive interview sized to the work:
* **Small feature / landing page:** 2–4 sharp questions.
* **New product / full-stack app:** 5–8 questions across two passes:
  1. **Brainstorm pass:** Understand the user's goal, audience, core workflow, and constraints (ask open questions first; don't steer with premature menus).
  2. **Grill pass:** Stress-test edge cases, failure modes, auth/data boundaries, non-goals, and trade-offs across 2–3 concrete architectural approaches with one clear recommendation.
* Ask **one focused batch or one high-leverage question at a time**; explain what each answer changes about what gets built.

### S-03 — Zero Hallucinated Requirements
Never pad a spec with unrequested enterprise features, invented metrics, or
assumed integrations. Every line in `SPEC.md` (or `docs/specs/YYYY-MM-DD-<slug>.md`)
must carry an explicit grounding tag:
* `[Confirmed]` — directly stated or approved by the user.
* `[Proposed Default]` — agent suggestion that requires explicit user approval or removal before coding starts.

### S-04 — Explicit Non-Goals
Every spec must include a **Non-Goals (Out of Scope)** section naming at least
2–3 plausible features deliberately excluded from this version to prevent scope
creep during implementation.

### S-05 — Lean Project Truth (`AGENTS.md`)
Immediately after the spec is approved, create (or update) a concise `AGENTS.md`
(~30–80 lines) containing only durable project truth:
* Identity & active spec path
* Real stack, package manager, folder layout, and deploy target
* Project-specific engineering guardrails (YAGNI, security boundaries, secrets hygiene)
* Git branch & commit conventions
* Exact runnable verification commands (lint, typecheck, test, build)

Never dump long generic coding tutorials or copied skill manuals into `AGENTS.md`.

### S-06 — Hard Scope Gate (No Code Before Approval)
Drafting `SPEC.md` and `AGENTS.md` for review is encouraged, but do not scaffold
projects, install dependencies, create application source files, or invoke
implementation steps until the user explicitly approves the grounded spec and
`AGENTS.md` (unless the user explicitly asks for a labeled throwaway spike or
opts out of planning).

### S-07 — Same-Branch Doc Sync
When scope, routes, schema, env vars, or commands change during implementation,
update `SPEC.md` (including its Change Log) and `AGENTS.md` in the **same branch**
so docs never drift from code.

### S-08 — Brownfield Non-Destruction & Drift Audit
When invoked on an existing repo (to adopt or fix drifted docs):
1. Read actual code, routes, schema, scripts, and deploy configs first.
2. Compare existing `PRD.md` / `SPEC.md` / `README.md` against the real codebase.
3. Produce a **Drift Report** listing:
   * **Documented but unimplemented** (hallucinated or stale claims)
   * **Implemented but undocumented** (real behavior missing from docs)
   * **Contradictions** (e.g., wrong stack, outdated env vars, dead scripts)
4. Only rewrite docs after the user confirms which discrepancies should be reconciled.

---

## Scope Gate Exit Criteria (`PASS` Requires All)

* [ ] Repo recon completed (no guessed stack or ignored conventions)
* [ ] User goal, core workflows, and non-goals confirmed
* [ ] Architecture approach chosen with trade-offs stated
* [ ] `SPEC.md` (or `docs/specs/YYYY-MM-DD-<slug>.md`) written with zero untagged assumptions
* [ ] `AGENTS.md` written/updated with real stack, layout, deploy target, and verification commands
* [ ] User explicitly approved the spec before coding begins

---

## Specialist Interoperability
If the user's environment has dedicated brainstorming, interviewing, or
architecture-grilling skills installed, let them assist during `S-02` while
enforcing `S-03` through `S-08` and the Scope Gate.

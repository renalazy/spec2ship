---
name: spec2ship-scope
description: >-
  Grounded project scoping, proportional grilling, zero-hallucination SPEC.md and
  AGENTS.md authoring, and brownfield documentation drift sync. Use when starting
  a new app or feature, when PRDs/specs/design docs feel bloated or hallucinated,
  when adopting structured rules into an existing codebase, or when reconciling
  drifted docs against real code.
---

# spec2ship-scope: Grounded discovery and docs

Produce tight, accurate specs and lean `AGENTS.md` files without inventing unrequested features or letting documentation drift away from the codebase.

## Rules (`S-01`–`S-08`)

### S-01: Recon before questions
Inspect the workspace first (`ls`, manifests, existing `AGENTS.md`, `SPEC.md`, `README.md`, `git log -n 10`). Never ask the user something the repository already answers. On existing repos, base every statement on observed files.

### S-02: Proportional grilling
Size the interview to the work:
* Small feature or landing page: 2–4 questions.
* New product or full-stack app: 5–8 questions across two passes:
  1. **Brainstorm pass:** Clarify the user's goal, audience, core workflow, and constraints. Start with open questions before presenting options.
  2. **Grill pass:** Stress-test edge cases, failure modes, auth and data boundaries, non-goals, and trade-offs across 2–3 concrete architectural options with one recommendation.
* Ask one focused batch or one high-leverage question at a time, and state what each answer changes about the build.

### S-03: Zero hallucinated requirements
Do not pad a spec with unrequested enterprise features, invented metrics, or assumed integrations. Tag every item in `SPEC.md` (or `docs/specs/YYYY-MM-DD-<slug>.md`):
* `[Confirmed]`: directly stated or approved by the user.
* `[Proposed Default]`: suggested by the agent; requires explicit user approval or removal before coding starts.

### S-04: Explicit non-goals
Include a **Non-Goals (Out of Scope)** section naming at least 2–3 plausible features deliberately excluded from this version to prevent scope creep during implementation.

### S-05: Lean project truth (`AGENTS.md`)
Once the spec is approved, create or update a short `AGENTS.md` (~30–80 lines) containing only durable project facts:
* Identity and active spec path
* Real stack, package manager, folder layout, and deploy target
* Project-specific guardrails (YAGNI, security boundaries, secrets hygiene)
* Git branch and commit conventions
* Exact runnable verification commands (lint, typecheck, test, build)

Keep generic coding tutorials and copied skill manuals out of `AGENTS.md`.

### S-06: Hard Scope Gate
Drafting `SPEC.md` and `AGENTS.md` for review is fine, but do not scaffold projects, install dependencies, create source files, or start implementation until the user approves them (unless the user explicitly requests a labeled throwaway spike or opts out of planning).

### S-07: Same-branch doc sync
When scope, routes, schema, env vars, or commands change during implementation, update `SPEC.md` (ticking completed `- [x]` requirement checkboxes and appending to its Change Log) and `AGENTS.md` in the same branch.

### S-08: Brownfield non-destruction and drift audit
When invoked on an existing repo to adopt `spec2ship` or reconcile drifted docs:
1. Read actual code, routes, schema, scripts, and deploy configs first.
2. Compare existing `PRD.md`, `SPEC.md`, and `README.md` against the real codebase.
3. Produce a **Drift Report** listing:
   * Documented but unimplemented claims
   * Implemented behavior missing from docs
   * Contradictions (wrong stack, outdated env vars, dead scripts, wrong ports)
4. Rewrite docs only after the user confirms which discrepancies to reconcile.

## Scope Gate exit criteria

* [ ] Repo recon completed (no guessed stack or ignored conventions)
* [ ] User goal, core workflows, and non-goals confirmed
* [ ] Architecture approach chosen with trade-offs stated
* [ ] `SPEC.md` (or `docs/specs/YYYY-MM-DD-<slug>.md`) written with no untagged assumptions
* [ ] `AGENTS.md` written or updated with real stack, layout, deploy target, and verification commands
* [ ] User approved the spec before coding begins

## Specialist interoperability
If dedicated brainstorming, interviewing, or architecture-grilling skills are installed, let them assist during `S-02` while keeping `S-03`–`S-08` and the Scope Gate active.

---
name: spec2ship-build
description: >-
  Disciplined full-stack engineering for Phase 3 (data/schema/API contracts),
  Phase 4 (vertical-slice implementation & TDD), and Phase 5 (systematic
  root-cause debugging & live runtime verification). Use when designing schemas,
  building features slice-by-slice, writing tests, or diagnosing bugs without
  guess-patching.
---

# spec2ship-build: Data first, vertical slices, TDD, and debugging

Build software in small, verifiable vertical slices: lock data and trust boundaries first, test core behavior, verify live at runtime, and diagnose bugs by root cause rather than trial-and-error patching.

## Rules (`B-01`–`B-08`)

### B-01: Data and API contracts first (Data Gate)
For any stateful app or backend feature, lock the data layer before wiring UI:
* Define entities, primary/natural keys, foreign keys, `NOT NULL` / `UNIQUE` / `CHECK` constraints, and indexes for real query patterns.
* Write versioned, repeatable migrations and verify compatibility with the target database version before using newer SQL features.
* Define explicit API request/response shapes, error responses, and pagination or filtering rules before building frontend consumers.

### B-02: Trust-boundary validation
Treat all external input (HTTP bodies, query params, URL params, webhooks, file uploads, environment variables) as untrusted:
* Validate and parse inputs at the server/API boundary and return clear validation errors.
* Enforce authentication and object-level authorization (ownership, tenant, or role checks) on the server instead of relying on hidden UI controls or client-supplied user IDs.
* Parameterize all database queries and guard against XSS, SQL injection, and mass assignment.

### B-03: Verify real versions and current docs
Check installed versions before writing framework code:
* Read actual dependency versions (`package.json`, `go.mod`, `pyproject.toml`, etc.).
* For fast-moving frameworks or libraries (Next.js, React, Tailwind, ORMs), check bundled docs or a live documentation tool before relying on version-sensitive APIs.

### B-04: Vertical slice delivery
Build one thin, end-to-end working slice at a time (migration → domain logic → API/action → UI → tests → runtime check) instead of writing all database code, then all APIs, then all UI in one unverified batch. Each slice should deliver demonstrable user behavior and land cleanly on its own branch.

### B-05: Test-driven behavior
Test observable behavior:
* For domain logic, calculations, state transitions, permissions, and API handlers, write a failing test first (or alongside) covering the happy path and key edge cases.
* Keep core unit and handler tests runnable in-process (without requiring live network sockets or external ports) so the default test suite passes inside strict CI containers and offline sandboxes; put live socket or browser checks in a dedicated smoke/E2E step (`B-08`).
* For bug fixes, write a failing reproduction test first so the fix is verified and guarded against regressions.
* Avoid brittle tests coupled to private helper names or large snapshot dumps.

### B-06: Minimal, composable code
Keep implementations small and readable:
* Search for and reuse existing helpers, hooks, and components in the repo first.
* Avoid premature abstractions, wrapper factories, or single-use service layers until at least two real call sites need them.
* Avoid boolean prop proliferation in UI components; prefer composition and explicit variants.
* Do not add a third-party package when the standard library, platform API, or an existing dependency solves the problem cleanly.

### B-07: Systematic root-cause debugging
When a test, build, or runtime flow fails:
1. **Reproduce:** Capture the exact error, stack trace, inputs, and logs.
2. **Isolate the root cause:** Form a falsifiable hypothesis and verify it with evidence (logs, minimal repro, data flow inspection) instead of guess-patching in loops.
3. **Fix minimally:** Fix the underlying cause directly.
4. **Add a regression guard:** Keep a test or check that fails if the bug returns.

### B-08: Live runtime verification (Slice Gate)
Start the actual app or server and verify the slice end-to-end (real HTTP requests or browser walkthrough, checking UI rendering, console/network errors, server logs, and database persistence) rather than stopping once compilation or typecheck passes. Check both happy paths and failure paths (invalid input, empty state, unauthorized access).

## Data Gate and Slice Gate exit criteria

* **Data Gate (before UI wiring, if stateful):**
  * [ ] Schema, constraints, indexes, and migration checked against the target database version
  * [ ] API/server contracts and auth/validation boundaries defined
* **Slice Gate (before moving to the next slice):**
  * [ ] Slice works end-to-end (data → logic → UI/API)
  * [ ] Automated tests for core logic and edge cases pass
  * [ ] Runtime behavior verified in the running app with zero console or server errors
  * [ ] Lint, typecheck, and build pass with real command output

## Specialist interoperability
If specialized framework, database, TDD, debugging, or Playwright/E2E skills are installed, let them guide domain rules while `spec2ship-build` enforces `B-01`–`B-08` and the Data and Slice Gates.

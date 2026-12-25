---
name: spec2ship-build
description: >-
  Disciplined full-stack engineering for Phase 3 (data/schema/API contracts),
  Phase 4 (vertical-slice implementation & TDD), and Phase 5 (systematic
  root-cause debugging & live runtime verification). Use when designing schemas,
  building features slice-by-slice, writing tests, or diagnosing bugs without
  guess-patching.
---

# spec2ship-build — Data First, Vertical Slices, TDD & Root-Cause Debugging

Build software in small, verifiable vertical slices: lock data and trust
boundaries first, test core behavior, verify live at runtime, and diagnose bugs
by root cause instead of trial-and-error patching.

---

## Rules (`B-01` – `B-08`)

### B-01 — Data & API Contracts First (Data Gate)
For any stateful app or backend feature, lock the data layer **before** wiring UI:
* Define entities, primary/natural keys, foreign keys, `NOT NULL` / `UNIQUE` / `CHECK` constraints, and indexes for real query access patterns.
* Write versioned, repeatable schema migrations (check target DB engine/version compatibility before using modern SQL features).
* Define explicit API request/response contracts, error shapes, and pagination/filtering behavior before building frontend consumers.

### B-02 — Trust-Boundary Validation
Treat all external input (HTTP bodies, query params, URL params, webhooks, file
uploads, environment variables) as untrusted:
* Validate and parse inputs at the server/API boundary with clear validation errors.
* Enforce authentication and object-level authorization (ownership/tenant/role checks) on the server — never rely on hidden UI buttons or client-supplied user IDs.
* Parameterize all database queries; prevent XSS, SQL injection, and mass assignment.

### B-03 — Verify Real Versions & Current Docs
Never guess framework APIs from stale memory:
* Check the project's actual dependency versions (`package.json`, `go.mod`, `pyproject.toml`, etc.) before writing framework code.
* When using fast-moving frameworks or libraries (e.g., Next.js, React, Tailwind, ORMs), consult installed docs or a live documentation tool before relying on nuanced APIs.

### B-04 — Vertical Slice Delivery
Implement one thin, end-to-end working slice at a time (migration → domain logic
→ API/action → UI → tests → runtime verify) rather than writing all database
code, then all APIs, then all UI in one giant unverified batch.
* Each slice should deliver demonstrable user value and land cleanly on its own branch.

### B-05 — Test-Driven Behavior
Test real behavior, not implementation trivia:
* For domain logic, calculations, state transitions, permissions, and API handlers: write a failing test first (or immediately alongside) covering the happy path and key edge cases.
* Keep core unit and handler tests runnable in-process (without requiring live network sockets or external ports) so the default test suite passes cleanly inside strict CI containers and offline sandboxes; isolate live socket/browser verification in a dedicated smoke/E2E check (`B-08`).
* For bug fixes: always write a failing reproduction test first so the fix is proven and cannot regress.
* Avoid brittle tests coupled to internal private helper names or meaningless snapshot dumps.

### B-06 — Minimal, Composable Code (Anti-Over-Engineering)
Write code a teammate can read in 30 seconds:
* Search and reuse existing helpers, hooks, and components in the repo first.
* Avoid premature abstractions, wrapper factories, or single-use "service layers" until 2+ real call sites need them.
* Avoid boolean prop explosion in UI components; favor clean composition and explicit variants.
* Do not add a new third-party package when the standard library, platform primitive, or an existing dependency solves the problem cleanly.

### B-07 — Systematic Root-Cause Debugging
When something fails (test failure, build error, runtime bug, flaky behavior):
1. **Reproduce reliably:** Capture the exact error, stack trace, inputs, and logs.
2. **Isolate root cause:** Form a falsifiable hypothesis and verify it with evidence (logs, minimal repro, inspecting data flow) — never guess-patch repeatedly.
3. **Fix minimally:** Address the root cause, not just the symptom.
4. **Guard against regression:** Add a test or check confirming the bug stays dead.

### B-08 — Live Runtime Verification (Slice Gate)
Compiling or passing typecheck is **not** proof that a feature works:
* Start the actual app/server and verify the slice end-to-end (real HTTP requests or browser walkthrough, checking UI rendering, console/network errors, server logs, and database persistence).
* Check both happy paths and failure paths (invalid input, empty state, unauthorized access).

---

## Data Gate & Slice Gate Exit Criteria (`PASS` Requires All)

* **Data Gate (before UI wiring, if stateful):**
  * [ ] Schema, constraints, indexes, and migration reviewed for target DB version
  * [ ] API/server contracts and auth/validation boundaries defined
* **Slice Gate (before moving to next slice):**
  * [ ] Slice works end-to-end (data → logic → UI/API)
  * [ ] Automated tests for core logic and edge cases pass
  * [ ] Real runtime behavior verified in running app with zero console/server errors
  * [ ] Lint, typecheck, and build pass with real command output

---

## Specialist Interoperability
If the user's environment has specialized framework, database, TDD, debugging,
or Playwright/E2E testing skills installed, let those specialists drive deep
domain rules while `spec2ship-build` enforces `B-01`–`B-08` and the Data/Slice Gates.

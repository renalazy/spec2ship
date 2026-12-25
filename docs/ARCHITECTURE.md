# spec2ship Architecture & Complete 40-Rule Index

`spec2ship` is a modular, stack-agnostic, phase-gated engineering skill suite. Every skill stands on its own (zero hard dependencies) and interoperates cleanly with domain-specialist skills when present.

## Gate Pipeline

```text
Step 0: Silent Repo Recon (Greenfield | Brownfield Feature | Brownfield Adopt | Resume)
   │
   ▼
[Gate 1: Scope Gate]   spec2ship-scope  (S-01..S-08) → SPEC.md + AGENTS.md approved
   │
   ▼
[Gate 2: UX Gate]      spec2ship-ui     (U-01..U-08) → Flows, wireframes & 4 states approved
   │
   ▼
[Phase 2: Branch Plan] spec2ship-git    (G-01..G-04) → Vertical slices + clean feature branch
   │
   ▼
[Gate 3: Data Gate]    spec2ship-build  (B-01..B-03) → Schema, migrations & API contracts locked
   │
   ▼
[Gate 4: Slice Gate]   spec2ship-build + spec2ship-ui (B-04..B-08, U-05..U-08)
                       → Vertical slice coded, tested, debugged & verified live
   │
   ▼
[Gate 5: Git Gate]     spec2ship-git    (G-05..G-08) → Real verification proof, diff review, clean PR
   │
   ▼
[Gate 6: Ship Gate]    spec2ship-ship   (D-01..D-08) → Binary PASS / FAIL production & launch report
```

*(Non-UI projects skip the UX Gate; stateless projects skip the Data Gate. Gates never apply where the underlying concern does not exist.)*

---

## Complete Rule Index (40 Rules)

### `spec2ship-scope` — Grounded Discovery & Docs (`S-01` – `S-08`)
* **S-01 (Recon Before Questions):** Inspect the repo first; never ask what existing files already answer.
* **S-02 (Proportional Grilling):** Match interview depth to project size (2–4 questions for small changes, 5–8 for new products).
* **S-03 (Zero Hallucinated Requirements):** Every spec item must be labeled `[Confirmed]` or `[Proposed Default]` — never silently invent features.
* **S-04 (Explicit Non-Goals):** Every spec must list what is deliberately *out of scope* for this version.
* **S-05 (Lean Project Truth):** Generate a concise `AGENTS.md` (~30–80 lines) capturing real stack, layout, guardrails, deploy target, and verification commands.
* **S-06 (No Code Before Scope Gate):** Zero source files, scaffolding, or package installs until the user approves `SPEC.md` and `AGENTS.md`.
* **S-07 (Same-Branch Doc Sync):** When requirements or architecture change mid-build, update `SPEC.md` and `AGENTS.md` in the same branch.
* **S-08 (Brownfield Non-Destruction):** On existing repos, document the *actual* codebase first and flag drift instead of rewriting conventions.

### `spec2ship-ui` — UX Structure & UI Craft (`U-01` – `U-08`)
* **U-01 (Structure Before Styling):** Define user goal, layout hierarchy (text wireframe), and navigation flow before choosing colors or decorations.
* **U-02 (One Primary Action Per Screen):** Every screen or view has one unmistakable primary action and clear visual hierarchy.
* **U-03 (Four Mandatory States):** Every interactive or data-driven view must design **loading, empty, error, and populated** states explicitly.
* **U-04 (Responsive & Touch First — Mechanically Verified):** Verify `375px`, `768px`, and `1280px` in a real rendered browser via `skills/spec2ship-ui/scripts/check-viewport.mjs` (0px overflow, `>= 24px` hard / `>= 44px` recommended touch targets, `>= 16px` mobile inputs) plus visual screenshot review; mark `UNVERIFIED` if no browser is available — never fake `PASS`.
* **U-05 (Consistent Design Tokens):** Lock a coherent typography scale, spacing rhythm, and limited color palette (1 primary accent, clear neutral ladder, semantic status colors).
* **U-06 (No Generic AI Slop):** Ban unearned glassmorphism, gratuitous neon gradients, repetitive icon-in-box 3-card grids where prose/tables fit better, and fabricated testimonials/metrics.
* **U-07 (Accessible Interactive Craft):** Enforce readable contrast (`>= 4.5:1` body text), visible keyboard focus rings, semantic HTML/ARIA, real form labels, and honest error messages.
* **U-08 (Purposeful Motion):** Animations must clarify spatial state or feedback (`150–300ms`, transform/opacity only, respecting `prefers-reduced-motion`) — never decorative jitter.

### `spec2ship-build` — Data, Vertical Slices, TDD & Debugging (`B-01` – `B-08`)
* **B-01 (Data & Contracts First):** Lock database schema, keys, indexes, constraints, migrations, and API request/response shapes before wiring UI.
* **B-02 (Trust-Boundary Validation):** Validate inputs, auth, and authorization on the server/boundary — never rely on client-side checks alone.
* **B-03 (Verify Current Docs):** Check real installed versions and live documentation before using fast-moving framework APIs; never guess deprecated signatures.
* **B-04 (Vertical Slice Delivery):** Build end-to-end working slices (data → API → UI → test) rather than sprawling half-finished horizontal layers.
* **B-05 (Test-Driven Behavior):** Write failing tests for core business logic, edge cases, and bug reproductions before (or alongside) implementing fixes.
* **B-06 (Minimal, Composable Code):** Reuse existing helpers first; avoid premature abstractions, boolean prop explosion, and unnecessary third-party dependencies.
* **B-07 (Root-Cause Debugging):** On any bug or failure, reproduce → isolate root cause with evidence → fix minimally → add a regression test. Never guess-patch in loops.
* **B-08 (Live Runtime Verification):** Confirm the slice works in a real running app (HTTP/UI/logs), not just that TypeScript or the compiler succeeds.

### `spec2ship-git` — Branching, Commits, Review & PR Hygiene (`G-01` – `G-08`)
* **G-01 (Protect Default Branch):** Never dump feature work directly onto `main`/`master`; cut a descriptive branch (`feat/...`, `fix/...`, `chore/...`) per slice.
* **G-02 (Isolated Workspaces for Parallel Work):** Use git worktrees or separate branches when tackling independent features concurrently.
* **G-03 (Atomic, Focused Diffs):** Keep each branch and commit scoped to one coherent slice; never mix unrelated refactors with feature changes.
* **G-04 (Conventional Commits):** Format commits cleanly (`feat(scope): ...`, `fix(scope): ...`, `docs(...)`, `refactor(...)`, `test(...)`).
* **G-05 (Evidence Before Completion):** Never claim a task or slice is done without running the repo's real lint, typecheck, test, and build commands and reporting actual results.
* **G-06 (Spec-Backed Code Review):** Before merging, review the full diff against `SPEC.md` (requirements met, non-goals respected, no dead code, no leaked secrets).
* **G-07 (Clean PR Packaging):** Provide a structured PR summary: what changed, why, verification evidence, migration/env notes, and rollback path.
* **G-08 (Explicit Push & Merge Consent):** Never run destructive git resets, force-pushes, or pushes to remote without explicit user instruction.

### `spec2ship-ship` — Deploy Readiness & Product Launch (`D-01` – `D-08`)
* **D-01 (Environment Parity):** Every required environment variable is documented in `.env.example` with safe placeholder values and validated at startup.
* **D-02 (Zero Hardcoded Secrets):** Scan tracked files and diffs for API keys, tokens, credentials, and private URLs before shipping.
* **D-03 (Production Build Verification):** Run the real production build and production start/preview — never ship on dev-server success alone.
* **D-04 (Failure Resilience & Observability):** Include error boundaries / structured error responses, a healthcheck endpoint (for services/APIs), and clean logging.
* **D-05 (Migration & Rollback Safety):** Document exact deploy steps, database migration order, and a clear rollback path for every release.
* **D-06 (Pre-Ship Security & Perf Audit):** Check auth boundaries, CORS/CSRF/rate-limiting where relevant, bundle/asset weight, and Core Web Vitals on web apps.
* **D-07 (Product Website Launch Readiness):** For public sites/apps, verify truthful non-slop copy, clear primary CTA, title/description/OG tags, canonical URLs, `robots`/`sitemap`, and structured data where applicable.
* **D-08 (Honest Ship Gate Verdict):** Always end with a structured `PASS / FAIL / UNVERIFIED` Ship Gate report; any failing or unrun mandatory check blocks unconditional `PASS` until fixed, verified, or explicitly waived by the user.

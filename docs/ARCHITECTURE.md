# spec2ship Architecture & Complete 40-Rule Index

`spec2ship` is a modular, stack-agnostic engineering skill suite. Each skill works on its own with no hard dependencies and defers domain-specific checks to specialist skills when present.

## Gate pipeline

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
[Gate 4: Slice Gate]   spec2ship-build + spec2ship-ui (B-04..B-08, U-04..U-08)
                       → Vertical slice coded, tested, debugged & verified live
   │
   ▼
[Gate 5: Git Gate]     spec2ship-git    (G-05..G-08) → Real verification proof, diff review, clean PR
   │
   ▼
[Gate 6: Ship Gate]    spec2ship-ship   (D-01..D-08) → PASS / FAIL / UNVERIFIED deploy & launch report
```

Non-UI projects skip the UX Gate; stateless projects skip the Data Gate. Skip any gate whose underlying concern does not exist.

## Complete rule index (40 rules)

### `spec2ship-scope`: Grounded discovery and docs (`S-01`–`S-08`)
* **S-01 (Recon Before Questions):** Inspect the repo first; never ask what existing files already answer.
* **S-02 (Proportional Grilling):** Match interview depth to project size (2–4 questions for small changes, 5–8 for new products).
* **S-03 (Zero Hallucinated Requirements):** Label every spec item `[Confirmed]` or `[Proposed Default]` instead of silently inventing features.
* **S-04 (Explicit Non-Goals):** List what is deliberately out of scope for this version.
* **S-05 (Lean Project Truth):** Write a concise `AGENTS.md` (~30–80 lines) capturing real stack, layout, guardrails, deploy target, and verification commands.
* **S-06 (No Code Before Scope Gate):** Drafting `SPEC.md` and `AGENTS.md` for review is fine; hold source files, scaffolding, and package installs until the user approves them.
* **S-07 (Same-Branch Doc Sync):** When requirements or architecture change mid-build, update `SPEC.md` (ticking `- [x]` checkboxes and adding Change Log entries) and `AGENTS.md` in the same branch.
* **S-08 (Brownfield Non-Destruction):** On existing repos, document the actual codebase first and report drift before changing conventions.

### `spec2ship-ui`: UX structure and rendered viewport checks (`U-01`–`U-08`)
* **U-01 (Structure Before Styling):** Define the user goal, navigation flow, and a visual lo-fi wireframe (`skills/spec2ship-ui/resources/WIREFRAME.template.html` or Figma frames via Figma MCP) before choosing colors or writing app UI code.
* **U-02 (One Primary Action Per Screen):** Give each screen or modal one clear primary action and demote secondary or destructive actions.
* **U-03 (Four Mandatory States):** Design loading, empty, error, and populated states explicitly for every data-driven or interactive view.
* **U-04 (Responsive & Touch First, Mechanically Verified):** Verify `375px`, `768px`, and `1280px` in a real browser via `skills/spec2ship-ui/scripts/check-viewport.mjs` (0px overflow, `>= 24px` hard and `>= 44px` recommended touch targets, `>= 16px` mobile inputs) and review every screenshot. Mark `UNVERIFIED` if no browser is available; never mark `PASS` from reading CSS alone.
* **U-05 (Consistent Design Tokens):** Use a consistent typography scale, spacing ladder, and limited color palette (1 primary accent, neutral surfaces, semantic status colors).
* **U-06 (No Generic AI UI Defaults):** Avoid unearned glassmorphism, neon gradients, 3-card icon grids where a list or table works better, and fabricated testimonials or metrics.
* **U-07 (Accessible Interactive Craft):** Check body text contrast (`>= 4.5:1`), visible `:focus-visible` rings, semantic HTML/ARIA, linked form labels, and plain error messages.
* **U-08 (Purposeful Motion):** Use short animations (`150–250ms`, `transform`/`opacity` only, honoring `prefers-reduced-motion`) to clarify spatial state changes rather than decorate.

### `spec2ship-build`: Data, vertical slices, TDD, and debugging (`B-01`–`B-08`)
* **B-01 (Data & Contracts First):** Lock database schema, keys, indexes, constraints, migrations, and API request/response shapes before wiring UI.
* **B-02 (Trust-Boundary Validation):** Validate inputs, auth, and authorization on the server instead of relying on client-side checks.
* **B-03 (Verify Current Docs):** Check installed dependency versions and current documentation before using fast-moving framework APIs.
* **B-04 (Vertical Slice Delivery):** Build thin end-to-end slices (data → API → UI → test) rather than large unverified horizontal layers.
* **B-05 (Test-Driven Behavior):** Write failing tests for core business logic, edge cases, and bug reproductions; keep unit/handler tests runnable in-process so they work in offline sandboxes and CI.
* **B-06 (Minimal, Composable Code):** Reuse existing helpers first; avoid premature abstractions, boolean prop proliferation, and unnecessary packages.
* **B-07 (Root-Cause Debugging):** On any failure, reproduce it, isolate the root cause with evidence, apply a minimal fix, and add a regression test.
* **B-08 (Live Runtime Verification):** Confirm the slice works in a running app (HTTP, UI, logs, persistence) instead of stopping at compilation or typecheck.

### `spec2ship-git`: Branching, commits, review, and PR hygiene (`G-01`–`G-08`)
* **G-01 (Protect Default Branch):** Cut a descriptive branch (`feat/...`, `fix/...`, `chore/...`) per slice instead of dumping feature work onto `main`/`master`.
* **G-02 (Isolated Workspaces for Parallel Work):** Use `git worktree` or separate branches when working on independent features concurrently.
* **G-03 (Atomic, Focused Diffs):** Scope each branch and commit to one logical change; keep unrelated refactors out.
* **G-04 (Conventional Commits):** Use Conventional Commits (`feat(scope): ...`, `fix(scope): ...`, `docs(...)`, `refactor(...)`, `test(...)`).
* **G-05 (Evidence Before Completion):** Run the repo's lint, typecheck, test, and build commands after the final edit and report actual results before claiming done.
* **G-06 (Independent Adversarial Code Review):** Run a fresh-context diff review (via an installed review skill or `skills/spec2ship-git/resources/CODE-REVIEW-PROMPT.md`) checking critical value/state integrity, sub-route SEO/i18n, caching, security, a11y, and spec sync; any unresolved Critical or Important finding blocks Git Gate and Ship Gate.
* **G-07 (Clean PR Packaging):** Write a concise PR summary covering what changed, why, verification commands, migration/env notes, and rollback path.
* **G-08 (Explicit Push & Merge Consent):** Never run destructive git resets, force-pushes, or pushes to a remote without explicit user instruction.

### `spec2ship-ship`: Deploy readiness and product launch (`D-01`–`D-08`)
* **D-01 (Environment Parity):** Document every required environment variable in `.env.example` with safe placeholder values and validate them on startup.
* **D-02 (Zero Hardcoded Secrets):** Scan tracked files and diffs for API keys, tokens, credentials, and private URLs before shipping.
* **D-03 (Production Build Verification):** Run the production build and start/preview the built artifact rather than relying on dev-server success.
* **D-04 (Failure Resilience & Observability):** Include error boundaries or structured error responses, a healthcheck endpoint for services/APIs, and safe logging.
* **D-05 (Migration & Rollback Safety):** Document deploy order, database migration steps, and a concrete rollback path for every release.
* **D-06 (Pre-Ship Security & Perf Audit):** Check auth boundaries, CORS/CSRF/cookies, dependency advisories, asset sizes, queries, and initial load weight.
* **D-07 (Product Website Launch Readiness):** For public sites/apps, check truthful copy, clear primary CTA, title/description/OG tags, canonical URLs, `robots`/`sitemap`, and structured data where applicable.
* **D-08 (Honest Ship Gate Verdict):** Require independent code review (`G-06`) and end with a `PASS` / `FAIL` / `UNVERIFIED` Ship Gate report; any failing or unrun mandatory check blocks an unconditional `PASS` until fixed, verified, or waived by the user.

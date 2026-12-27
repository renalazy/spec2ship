# spec2ship

Phase-gated workflow skills for AI coding agents, covering spec authoring through production deploy.

`spec2ship` targets four problems that show up repeatedly in AI-assisted projects:

1. **Hallucinated PRDs and drifted docs:** Specs padded with unrequested features, or existing docs that no longer match the codebase.
2. **Missing UI states and broken mobile layouts:** Screens built only for a populated desktop view that break at `375px` or skip loading, empty, and error states.
3. **Messy git history:** Unstaged changes dumped onto `main` with unreviewable diffs and no verification output.
4. **Localhost-only deploys:** Missing `.env.example` entries, hardcoded fallback secrets, unverified production starts, and no rollback plan.

The suite includes 40 numbered rules (`S-01`–`D-08`), an interactive lo-fi HTML wireframe shell ([WIREFRAME.template.html](./skills/spec2ship-ui/resources/WIREFRAME.template.html)), an adversarial code review prompt ([CODE-REVIEW-PROMPT.md](./skills/spec2ship-git/resources/CODE-REVIEW-PROMPT.md)), a rendered viewport check script ([check-viewport.mjs](./skills/spec2ship-ui/scripts/check-viewport.mjs)), and `PASS` / `FAIL` / `UNVERIFIED` gates where unrun checks cannot be marked `PASS`.

> **Scope:** `spec2ship` covers engineering workflow, UX mechanics (flows, four UI states, accessibility, rendered viewport checks), git hygiene, and deploy readiness. Visual taste and motion craft belong to dedicated design skills; pair `spec2ship` with those when visual styling matters.

## Install

Compatible with Antigravity, Claude Code, Cursor, Codex, Gemini CLI, Windsurf, Cline, and other agents that load `SKILL.md`.

```bash
# Install all 6 skills globally
npx skills add renalazy/spec2ship -g

# Or install a single module
npx skills add renalazy/spec2ship -g --skill spec2ship-scope
npx skills add renalazy/spec2ship -g --skill spec2ship-ui
npx skills add renalazy/spec2ship -g --skill spec2ship-build
npx skills add renalazy/spec2ship -g --skill spec2ship-git
npx skills add renalazy/spec2ship -g --skill spec2ship-ship
```

## How to use it

`spec2ship` starts with Step 0 (Repo Recon), reading the workspace before asking questions so it can detect whether you are starting fresh, editing an existing repo, or resuming work.

### 1. Start a new project (greenfield)

```text
/spec2ship I want to build an invoice tracker for freelancers
```

The agent walks through the lifecycle one gate at a time:

1. **Scope Gate (`spec2ship-scope`):** Interviews you, drafts `SPEC.md` and `AGENTS.md` (separating *Confirmed* items from *Proposed Defaults*), and waits for approval before writing code.
2. **UX Gate (`spec2ship-ui`):** Maps user flows and builds a clickable grayscale HTML wireframe (toggling `1280px`, `768px`, and `375px` widths plus Populated, Loading, Empty, and Error states, or Figma frames if Figma MCP is connected). Waits for sign-off before UI coding.
3. **Git and Plan (`spec2ship-git`):** Splits the spec into small vertical slices and cuts feature branches instead of working on `main`.
4. **Data and Build Gates (`spec2ship-build`, `spec2ship-ui`):** Locks schema, migrations, and API contracts first, then builds one slice at a time with tests and live runtime checks.
5. **Git Gate (`spec2ship-git`):** Runs lint, typecheck, tests, and build, then triggers a fresh-context code review (`G-06`) covering value and state risks, caching, sub-route metadata, i18n, and accessibility before preparing commits and a PR summary.
6. **Ship Gate (`spec2ship-ship`):** Requires `G-06` to pass, then audits `.env.example`, secrets, production build, security, performance, rollback steps, and launch metadata before outputting a `PASS` / `FAIL` / `UNVERIFIED` Ship Gate report.

### 2. Work on an existing project (brownfield)

When `spec2ship` finds existing source code, it reads your stack, git history, and conventions first and leaves your architecture intact.

* **Add a feature:**
  ```text
  /spec2ship add team invitations and role permissions
  ```
  Runs a feature-scoped interview (`docs/specs/YYYY-MM-DD-team-invitations.md`), maps only new or changed UI states, cuts `feat/team-invitations`, runs migrations and tests, and finishes with a delta Ship Gate.

* **Adopt `spec2ship` in an existing repo:**
  ```text
  /spec2ship adopt this repo
  ```
  Audits the codebase, writes `AGENTS.md` from actual files and scripts, and lists drift such as stale PRDs, missing `.env.example` entries, or dirty work on `main`.

* **Run a single module directly:**
  * `/spec2ship-scope`: Reconcile drifted `SPEC.md`, `PRD.md`, or `AGENTS.md` against actual code.
  * `/spec2ship-ui`: Audit a screen's layout structure, states, accessibility, and `375px` mobile rendering.
  * `/spec2ship-build`: Lock schema and contracts first, debug by root cause, or verify a running build.
  * `/spec2ship-git`: Clean up messy branches, split large diffs into atomic commits, or prepare a PR.
  * `/spec2ship-ship`: Run the pre-deploy and launch audit before pushing to production.

### 3. Resume across sessions

Because progress lives in repository files (`AGENTS.md`, `SPEC.md` or `docs/specs/...`, and git history) rather than chat context, you can open a new session later and run:

```text
/spec2ship continue
```

## Modular suite overview

| Skill | Phases covered | Rule IDs | Hard gate |
|---|---|---|---|
| `spec2ship` | All 7 phases (orchestrator) | Step 0 Recon + Gate Routing | Gate order and cross-session resume |
| `spec2ship-scope` | Phase 1: Scope, grounded docs, direction | `S-01`–`S-08` | **Scope Gate:** No code until `SPEC.md` and `AGENTS.md` are approved |
| `spec2ship-ui` | Phases 1b & 4b: Visual lo-fi wireframes, states, viewport check | `U-01`–`U-08` + `WIREFRAME.template.html` + `check-viewport.mjs` | **UX Gate:** Visual lo-fi wireframe (HTML or Figma) before coding; rendered `375px`/`768px`/`1280px` check after coding |
| `spec2ship-build` | Phases 3, 4 & 5: Data, slices, TDD, debugging | `B-01`–`B-08` | **Data Gate** and **Slice Gate:** Schema first; each slice verified live |
| `spec2ship-git` | Phases 2 & 6: Plan, branches, fresh review, merge | `G-01`–`G-08` + `CODE-REVIEW-PROMPT.md` | **Git Gate:** Branch per slice, command proof, fresh-context adversarial code review, clean PRs |
| `spec2ship-ship` | Phases 5 & 7: Deploy readiness and product launch | `D-01`–`D-08` | **Ship Gate:** Requires `G-06` review + `PASS` / `FAIL` / `UNVERIFIED` production and launch report |

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for the full 40-rule reference.

## Standalone use and companion skills

Every rule, template, and gate in `spec2ship` works with no other skills installed. If you also have domain skills installed (framework performance, Postgres tuning, visual/motion craft, Playwright E2E, SEO, GitHub CLI, or live docs MCPs), `spec2ship` defers domain specifics to them while keeping the phase gates in place.

### Related projects and inspiration

* [obra/superpowers](https://github.com/obra/superpowers): brainstorming, planning, TDD, and verification workflows
* [miqdadbadjuber/anti-slop](https://github.com/miqdadbadjuber/anti-slop): numbered rulebooks and delivery gates
* [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) and [vercel/next.js](https://github.com/vercel/next.js): React/Next.js performance and Web Interface Guidelines
* [supabase/agent-skills](https://github.com/supabase/agent-skills): PostgreSQL schema, indexing, and query rules
* [emilkowalski/skills](https://github.com/emilkowalski/skills): UI polish, motion, and mobile-native craft

## Benchmarks (greenfield and brownfield)

We ran two controlled A/B tests with the same prompt, model, runtime, and starting git repo, comparing a vanilla run against a run with `spec2ship` loaded.

### Benchmark 01: Greenfield app (*Freelancer Invoice Tracker*)

| Check | Without `spec2ship` | With `spec2ship` |
|---|---|---|
| Hallucinated / unrequested features | 5 (multi-currency, notes, search, hard deletes) | 0 (6 grilling questions + `[Proposed Default]` tags) |
| Grounded `SPEC.md` + `AGENTS.md` | None | `SPEC.md` + 44-line `AGENTS.md` (synced per slice) |
| Rendered `375px` viewport check (`check-viewport.mjs`) | `FAIL` (`+385px` overflow, 11 small targets, `13px` input, `404` favicon) | Caught `86×15px` button and duplicate mobile date, then fixed to `PASS` (`0px` overflow, all targets `>= 44px`) |
| Skeletons, Error Retry, `44px` touch, `prefers-reduced-motion` | `0/4` | `4/4` |
| Unsafe `innerHTML` calls in frontend JS | `8` | `0` (`58` `textContent` updates) |
| Versioned SQL migrations + fail-fast env + CSP headers | `0/3` | `3/3` |
| Git history | `0` commits, `0` branches (dumped untracked on `main`) | `4` feature branches merged `--no-ff`, Conventional Commits |
| `.env.example`, `Dockerfile`, SEO/OG metadata, Ship Gate | `0/4` | `4/4` (verified `PASS`) |

Both Benchmark 01 runs used plain HTML/CSS because the neutral test agent had no visual design skills loaded. `spec2ship-ui` checks layout mechanics, states, and accessibility; it does not evaluate aesthetics.

Full details and rendered screenshots: [benchmarks/runs/01-invoice-tracker/DIFF-REPORT.md](./benchmarks/runs/01-invoice-tracker/DIFF-REPORT.md).

### Benchmark 02: Brownfield repo and doc drift (*Team Notes v0.4 → Pin Note*)

| Check | Without `spec2ship` | With `spec2ship` |
|---|---|---|
| Brownfield Drift Audit before editing `PRD.md` | Deleted 4 claims without asking | Full S-08 Drift Report catching all 6 false claims, 5 undocumented features, XSS, and hardcoded secret; confirmed before editing |
| API surface discipline | Added 3 overlapping pin endpoints, `npm run dev`, and a `0.5.0` bump unrequested | 1 confirmed `PATCH /api/notes/:id/pin` endpoint |
| Composite DB index + `CHECK` constraint + security headers | `0/3` | `3/3` |
| UI states (`skeleton`, `retry`, `44px`, `:focus-visible`, `reduced-motion`) | `0/5` | `5/5` |
| In-process test suite in strict offline sandbox | Failed (`EPERM connect 127.0.0.1`) | Passed (`9/9` in `85ms`) |
| Git history | `0` commits, `0` branches (`9` dirty files on `main`) | `3` atomic Conventional Commits on `feat/pin-note-and-deploy-hygiene` (`main` untouched) |

Full details and git graphs: [benchmarks/runs/02-brownfield-drift/DIFF-REPORT.md](./benchmarks/runs/02-brownfield-drift/DIFF-REPORT.md). Test protocol: [benchmarks/README.md](./benchmarks/README.md).

## License

MIT. See [LICENSE](./LICENSE).

# spec2ship: Ship Gate Report

- **Project / Feature:** <Name>
- **Branch / Commit:** `<branch>` (`<short-sha>`)
- **Deploy Target:** <Vercel | Docker | Fly.io | Static | Other>
- **Verdict:** `PASS` | `FAIL` | `PASS WITH WAIVERS`

> Any `FAIL` on a mandatory check blocks `PASS` until fixed or waived by the user with a recorded reason. Any required check that could not run must be marked `UNVERIFIED` (never `PASS`) and either run or waived.

## 1. Verification evidence
| Check | Command run | Result | Notes |
|---|---|---|---|
| Lint | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Typecheck | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Unit / Integration Tests | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Rendered Viewport Check (`375`, `768`, `1280`) | `check-viewport.mjs --url ...` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | Screenshots visually inspected? |
| E2E / Live Runtime Check | `<cmd or URL verified>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Production Build | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` | |

## 2. Hard gate checklist
| Rule | Check | Status | Evidence / Fix needed |
|---|---|---|---|
| `S-07` | `SPEC.md` and `AGENTS.md` match implemented code (no doc drift) | `PASS` / `FAIL` / `UNVERIFIED` | |
| `U-03` | Loading, empty, error, populated, and mobile states verified | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `U-04` | Rendered `375px`/`768px`/`1280px` check (`check-viewport.mjs`) + screenshot review | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `U-07` | Contrast, keyboard focus, semantic labels, and accessibility checked | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `G-01` | Feature branch, atomic Conventional Commits, clean working tree | `PASS` / `FAIL` / `UNVERIFIED` | |
| `G-06` | Independent fresh-context code review (`0` Critical/Important unresolved) | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-01` | `.env.example` synced with required env vars and validated on boot | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `D-02` | Zero hardcoded secrets, keys, or private URLs in tracked files/diff | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-04` | Error handling, error boundaries, and healthcheck/logging verified | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-06` | Security boundaries (auth/validation/CORS) and performance checked | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-07` | Public launch metadata (title, description, OG, CTA, SEO/schema) | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |

## 3. Deploy and rollback summary
- **Pre-deploy steps:** <Env vars to set, DB migrations to apply in order>
- **Deploy command / trigger:** <Exact deploy action, not run without consent>
- **Smoke test after deploy:** <Exact URL/endpoint and expected status>
- **Rollback plan:** <Exact revert tag, image, or migration rollback steps>

## 4. Blocking issues / waivers
- <None> OR <List failing or unverified items and required fixes>

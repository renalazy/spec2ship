# spec2ship — Ship Gate Report

- **Project / Feature:** <Name>
- **Branch / Commit:** `<branch>` (`<short-sha>`)
- **Deploy Target:** <Vercel | Docker | Fly.io | Static | Other>
- **Verdict:** **`PASS`** | **`FAIL`** | **`PASS WITH WAIVERS`**

> Any `FAIL` on a mandatory check blocks `PASS` until fixed or explicitly waived by the user with a recorded reason. Any required check that could not execute must be marked **`UNVERIFIED`** (never `PASS`) and either run or explicitly waived.

---

## 1. Verification Evidence (Real Command Output)
| Check | Command Run | Result | Notes |
|---|---|---|---|
| Lint | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Typecheck | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Unit / Integration Tests | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Rendered Viewport Check (`375`, `768`, `1280`) | `check-viewport.mjs --url ...` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | Screenshots visually inspected? |
| E2E / Live Runtime Check | `<cmd or URL verified>` | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| Production Build | `<cmd>` | `PASS` / `FAIL` / `UNVERIFIED` | |

## 2. Hard Gate Checklist
| Rule | Check | Status | Evidence / Fix Needed |
|---|---|---|---|
| `S-07` | `SPEC.md` & `AGENTS.md` match implemented code (zero doc drift) | `PASS` / `FAIL` / `UNVERIFIED` | |
| `U-03` | Loading, empty, error, populated & mobile states verified | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `U-04` | Rendered `375px`/`768px`/`1280px` check (`check-viewport.mjs`) + screenshot review | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `U-07` | Contrast, keyboard focus, semantic labels & accessibility checked | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `G-01` | Clean feature branch, atomic Conventional Commits, diff reviewed | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-01` | `.env.example` synced with all required env vars & validated on boot | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |
| `D-02` | Zero hardcoded secrets, keys, or private URLs in tracked files/diff | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-04` | Error handling, error boundaries & healthcheck/logging verified | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-06` | Security boundaries (auth/validation/CORS) & performance checked | `PASS` / `FAIL` / `UNVERIFIED` | |
| `D-07` | Public launch metadata (title, description, OG, CTA, SEO/schema) | `PASS` / `FAIL` / `UNVERIFIED` / `N/A` | |

## 3. Deploy & Rollback Summary
- **Pre-deploy steps:** <Env vars to set, DB migrations to apply in order>
- **Deploy command / trigger:** <Exact deploy action — not executed without consent>
- **Smoke test after deploy:** <Exact URL/endpoint & expected status>
- **Rollback plan:** <Exact revert tag/image/migration rollback strategy>

## 4. Blocking Issues / Waivers
- <None — ready to ship!> OR <List exact failing items and required fixes>

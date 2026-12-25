# spec2ship — Ship Gate Report

- **Project / Feature:** <Name>
- **Branch / Commit:** `<branch>` (`<short-sha>`)
- **Deploy Target:** <Vercel | Docker | Fly.io | Static | Other>
- **Verdict:** **`PASS`** | **`FAIL`**

> Any `FAIL` on a mandatory check blocks `PASS` until fixed or explicitly waived by the user with a recorded reason.

---

## 1. Verification Evidence (Real Command Output)
| Check | Command Run | Result | Notes |
|---|---|---|---|
| Lint | `<cmd>` | `PASS` / `FAIL` / `N/A` | |
| Typecheck | `<cmd>` | `PASS` / `FAIL` / `N/A` | |
| Unit / Integration Tests | `<cmd>` | `PASS` / `FAIL` / `N/A` | |
| E2E / Live Runtime Check | `<cmd or URL verified>` | `PASS` / `FAIL` / `N/A` | |
| Production Build | `<cmd>` | `PASS` / `FAIL` | |

## 2. Hard Gate Checklist
| Rule | Check | Status | Evidence / Fix Needed |
|---|---|---|---|
| `S-07` | `SPEC.md` & `AGENTS.md` match implemented code (zero doc drift) | `PASS` / `FAIL` | |
| `U-03` | Loading, empty, error, populated & mobile states verified | `PASS` / `FAIL` / `N/A` | |
| `U-07` | Contrast, keyboard focus, semantic labels & accessibility checked | `PASS` / `FAIL` / `N/A` | |
| `G-01` | Clean feature branch, atomic Conventional Commits, diff reviewed | `PASS` / `FAIL` | |
| `D-01` | `.env.example` synced with all required env vars & validated on boot | `PASS` / `FAIL` / `N/A` | |
| `D-02` | Zero hardcoded secrets, keys, or private URLs in tracked files/diff | `PASS` / `FAIL` | |
| `D-04` | Error handling, error boundaries & healthcheck/logging verified | `PASS` / `FAIL` | |
| `D-06` | Security boundaries (auth/validation/CORS) & performance checked | `PASS` / `FAIL` | |
| `D-07` | Public launch metadata (title, description, OG, CTA, SEO/schema) | `PASS` / `FAIL` / `N/A` | |

## 3. Deploy & Rollback Summary
- **Pre-deploy steps:** <Env vars to set, DB migrations to apply in order>
- **Deploy command / trigger:** <Exact deploy action — not executed without consent>
- **Smoke test after deploy:** <Exact URL/endpoint & expected status>
- **Rollback plan:** <Exact revert tag/image/migration rollback strategy>

## 4. Blocking Issues / Waivers
- <None — ready to ship!> OR <List exact failing items and required fixes>

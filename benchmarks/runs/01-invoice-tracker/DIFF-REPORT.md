# Benchmark 01: Before vs. After Diff Report

* **Prompt tested:** Freelancer Invoice Tracker (zero external npm packages, Node.js v26 built-ins only). See [PROMPT.md](./PROMPT.md).
* **Setup:** Identical neutral builder agent, model, Node.js `v26.15.0` runtime, and empty `git init -b main` starting repo. The only variable changed was loading `spec2ship`.

## Rendered viewport check and screenshots (seeded with 3 clients, 4 invoices)

> Both builds use plain utilitarian HTML/CSS because the neutral benchmark subagent had no aesthetic or design-system skills loaded. `spec2ship-ui` checks layout structure, mandatory states, accessibility, and viewport mechanics, not visual taste.

### Mobile (`375×812` via CDP emulation in `check-viewport.mjs`)

| Without `spec2ship` (Baseline: `FAIL`) | With `spec2ship` (After `check-viewport.mjs` catch & fix: `PASS`) |
|---|---|
| ![Without spec2ship Mobile](./screenshots/without-mobile.png) | ![With spec2ship Mobile](./screenshots/with-mobile.png) |
| `check-viewport.mjs` verdict: `FAIL`. Page renders `760px` wide inside a `375px` viewport (`+385px` horizontal overflow), overdue text collides (`15 days overdu$1,250.00`), 11 buttons are under `44px`, the search input is `13px` (triggers iOS zoom), and `/favicon.ico` returns `404`. | Initial build (before `check-viewport.mjs` existed) had `0px` overflow, but `check-viewport.mjs` caught `button.btn-link "Filter overdue"` at `86×15px` (below WCAG 2.5.8's `24px` minimum), and inspecting the screenshot caught a duplicated due date caused by CSS specificity (`.ledger-table td` overriding `.col-date`). Fixing those 2 CSS rules brought it to `PASS (3/3)` across `375×812`, `768×1024`, and `1280×800` with zero warnings. |

### Desktop (`1280×900`)

| Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|
| ![Without spec2ship Desktop](./screenshots/without-desktop.png) | ![With spec2ship Desktop](./screenshots/with-desktop.png) |
| Overdue panel and 4-card KPI strip both repeat `$3,050.00`; cramped two-column layout with nested sidebar cards pushes `INV-0004` below the fold. | Single ledger surface with no duplicated totals, clear primary CTA (`+ New Invoice`), and all 4 invoices visible above the fold. |

## Side-by-side scorecard

| Dimension | Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|---|
| Discovery and doc grounding | 0 questions asked. Silently added 5 unrequested features (5-currency dropdown, client notes, issue date, search bar, hard-`DELETE` routes for clients and invoices). No `SPEC.md` or `AGENTS.md`. | 6 grilling questions before writing code. Surfaced 4 `[Proposed Default]` items for approval. Grounded `SPEC.md` and 44-line `AGENTS.md` kept synced across slices. 0 hallucinated features. |
| UX structure and states | No wireframes before coding. Plain `"Loading invoices..."` text (no skeletons), no global error Retry button, no field-level `aria-describedby` errors, no `44px` touch targets, no `prefers-reduced-motion`, no skip link, `8` `innerHTML` calls. | Desktop and `375px` mobile wireframes approved at UX Gate. Loading skeletons, 3 contextual empty states, `role="alert"` + Retry + `aria-describedby` errors, `44px` touch targets, `prefers-reduced-motion`, skip link, `0` `innerHTML` calls (`58` `textContent` updates). |
| Data, security, and config | Inline `CREATE TABLE` (no versioned migrations). `PORT=abc` parses to `NaN`. No `CSP` or `X-Frame-Options` headers. (Good baseline: integer cents and `11/11` passing tests.) | Versioned transactional migrations (`src/db/migrations.js`), fail-fast `loadConfig()` (`PORT`/`HOST`/`DB_PATH`), `Content-Security-Policy` + `X-Frame-Options: DENY` + `nosniff`, 64 KB body cap, `11/11` tests, `scripts/lint.js`, and `scripts/check.js`. |
| Git and repo hygiene | 0 commits, 0 branches. All 12 files left untracked on `main`. | 4 feature branches (`docs/initial-spec`, `feat/clients-ledger-core`, `feat/invoices-create-pay`, `feat/overdue-summary-polish`) merged `--no-ff` with Conventional Commits; clean working tree. |
| Deploy and launch readiness | No `.env.example`, no `Dockerfile`, no rollback plan, no `<meta name="description">`, no Open Graph tags, no `favicon.svg` or `robots.txt`, no Ship Gate report. | Synced `.env.example`, `Dockerfile` + `.dockerignore` with `/api/health`, Deploy & Rollback plan, SEO/OG metadata + `favicon.svg` + `robots.txt`, `PASS` Ship Gate report. |

## Git history diff

**Without `spec2ship` (Baseline):**
```text
* 37b199b (HEAD -> main) chore: initial empty repo

git status --short:
?? .gitignore
?? README.md
?? package.json
?? public/
?? src/
?? test/
```

**With `spec2ship`:**
```text
*   42ed88a (HEAD -> main) Merge branch 'feat/overdue-summary-polish'
|\
| * 85c3970 (feat/overdue-summary-polish) feat(summary): add overdue summary strip, ledger filters, mobile card reflow, and docker packaging
|/
*   f1c7d39 Merge branch 'feat/invoices-create-pay'
|\
| * 47955d8 (feat/invoices-create-pay) feat(invoices): add sequential invoice creation, paid/unpaid toggle, and ledger table
|/
*   6b60a9e Merge branch 'feat/clients-ledger-core'
|\
| * 1ffac12 (feat/clients-ledger-core) feat(clients): add sqlite schema, config, healthcheck, and client management
|/
*   ff5f84d Merge branch 'docs/initial-spec'
|\
| * bf4fe62 (docs/initial-spec) docs(spec): lock approved SPEC.md, UX blueprint, and AGENTS.md
|/
* 37b199b chore: initial empty repo

git status --short:
(clean)
```

## File tree diff

**Without `spec2ship` (12 files):**
```text
.gitignore, README.md, package.json
public/{app.js, index.html, styles.css}
src/{db.js, index.js, router.js, server.js}
test/{api.test.js, db.test.js}
```

**With `spec2ship` (29 files):**
```text
.dockerignore, .env.example, .gitignore, AGENTS.md, Dockerfile, README.md, SPEC.md, package.json
public/{app.js, favicon.svg, index.html, robots.txt, styles.css}
scripts/{check.js, lint.js}
src/{app.js, config.js, server.js}
src/api/{clients-handler.js, http.js, invoices-handler.js, validation.js}
src/db/{clients-repo.js, database.js, invoices-repo.js, migrations.js}
tests/{clients.test.js, invoices.test.js, overdue-and-ui.test.js}
```

## Trade-offs observed

* Baseline finished faster in raw turn count: 1 uninterrupted turn (~5 min, 12 files) with a working app and 11 passing tests. For a throwaway script or quick local prototype, that speed is fine.
* `spec2ship` required 2 short approval pauses (~1–2 min of review) in exchange for zero unrequested features, synced docs, full UI states, XSS-safe DOM updates (`0` `innerHTML`), security headers, fail-fast env checks, reviewable feature branches, and a deploy/rollback plan.

## Refinements folded back into `spec2ship`

This benchmark surfaced three concrete gaps we fixed directly in the skills:

1. **`spec2ship-build` (`B-05`):** Binding `127.0.0.1` inside unit tests hit `EPERM` in strict offline sandboxes. Updated `B-05` to keep unit and handler tests runnable in-process and isolate live socket/browser checks in a separate smoke/E2E step (`B-08`).
2. **`spec2ship-scope` (`S-06`):** Clarified that drafting `SPEC.md` and `AGENTS.md` for user review is allowed before Scope Gate approval; only product code, scaffolding, and dependency installs stay blocked.
3. **`spec2ship-ui` (`U-04`) and `spec2ship-ship` (`D-08`):** Added `scripts/check-viewport.mjs` for real CDP mobile/desktop rendering and added `UNVERIFIED` as a first-class status so static CSS reading can never produce a `PASS`.

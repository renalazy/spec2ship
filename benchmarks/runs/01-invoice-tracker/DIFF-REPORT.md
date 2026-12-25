# Benchmark 01 — Before vs. After Diff Report

**Prompt tested:** Freelancer Invoice Tracker (zero external npm packages, Node.js v26 built-ins only) — see [PROMPT.md](./PROMPT.md).
**Controlled setup:** Identical neutral builder agent, identical model, identical Node.js `v26.15.0` environment, identical empty `git init -b main` starting repo. Only variable changed: **Without `spec2ship`** vs. **With `spec2ship`**.

---

## Visual Proof (Seeded With Identical Data: 3 Clients, 4 Invoices)

### Desktop (`1280×900`)

| Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|
| ![Without spec2ship Desktop](./screenshots/without-desktop.png) | ![With spec2ship Desktop](./screenshots/with-desktop.png) |
| Duplicated Overdue panel + 4-card KPI strip repeating `$3,050.00` twice, cramped two-column sidebar with nested cards, `INV-0004` pushed below the fold. | Single calm financial ledger, zero duplicated metrics, clear blue primary CTA (`+ New Invoice`), crimson overdue rail, all 4 invoices cleanly visible above the fold. |

### Mobile (`375×812`)

| Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|
| ![Without spec2ship Mobile](./screenshots/without-mobile.png) | ![With spec2ship Mobile](./screenshots/with-mobile.png) |
| Overdue banner `$3,050.00` and `Mark Paid` buttons clip off the right edge; ledger table pushed far down below 4 stacked KPI cards. | Clean stacked invoice card with full-width `44px` `Mark Paid` touch target — **honest catch:** inspecting this real `375px` screenshot caught minor right-edge overflow in the top summary/header because Run B checked CSS statically instead of rendering at `375px`. We immediately upgraded `U-04` to require real rendered `375px` overflow verification. |

---

## Side-by-Side Scorecard

| Dimension | Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|---|
| **Discovery & Doc Grounding** | **0 questions asked.** Silently invented 5 unrequested features (5-currency dropdown, client notes, issue date, search bar, hard-`DELETE` endpoints for clients & invoices). No `SPEC.md`, no `AGENTS.md`. | **6 sharp grilling questions** before writing code. Explicitly surfaced 4 `[Proposed Default]` items for approval. Grounded `SPEC.md` + 44-line `AGENTS.md` kept in sync across slices. **0 hallucinated features.** |
| **UX Structure & UI Craft** | No wireframes before coding. Plain `"Loading invoices..."` text (no skeletons), no global error Retry button, no field-level `aria-describedby` errors, no `44px` mobile touch targets, no `prefers-reduced-motion`, no skip link, **8 `innerHTML` calls**. | Desktop + `375px` mobile text wireframes approved at UX Gate. Geometry-preserving loading skeletons, 3 contextual empty states, `role="alert"` + Retry + field-level `aria-describedby` errors, `44px` touch targets, `prefers-reduced-motion`, skip link, **0 `innerHTML` calls** (`58` safe `textContent` updates). |
| **Data, Security & Config** | Inline `CREATE TABLE` (no versioned migrations). `PORT=abc` silently parses to `NaN`. No `CSP` or `X-Frame-Options` headers. *(Good baseline: integer cents + `11/11` tests passing.)* | Versioned transactional migrations (`src/db/migrations.js`), fail-fast `loadConfig()` (`PORT`/`HOST`/`DB_PATH`), `Content-Security-Policy` + `X-Frame-Options: DENY` + `nosniff`, 64 KB body cap, `11/11` tests + `scripts/lint.js` + `scripts/check.js`. |
| **Git & Repo Hygiene** | **0 commits, 0 branches.** All 12 files left untracked straight on `main`. | **4 clean feature branches** (`docs/initial-spec`, `feat/clients-ledger-core`, `feat/invoices-create-pay`, `feat/overdue-summary-polish`) merged `--no-ff` with Conventional Commits; clean working tree. |
| **Deploy & Launch Readiness** | No `.env.example`, no `Dockerfile`, no rollback plan, no `<meta name="description">`, no Open Graph tags, no `favicon.svg` / `robots.txt`, no Ship Gate report. | Synced `.env.example`, `Dockerfile` + `.dockerignore` with `/api/health` healthcheck, Deploy & Rollback plan, full SEO/OG metadata + `favicon.svg` + `robots.txt`, binary **`PASS` Ship Gate Report**. |

---

## Exact Git History Diff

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

---

## Exact File Tree Diff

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

---

## Honest Trade-Offs Observed

* **Baseline (`without-spec2ship`) was faster in raw turn count:** Finished in 1 uninterrupted turn (~5 min, 12 files) with a solid working app and 11 passing tests. For a quick throwaway script or local 10-minute prototype, baseline speed is fine.
* **`spec2ship` trades 2 short human gate approvals (~1–2 min of review) for production discipline:** Zero unrequested features, grounded docs that stay in sync, real loading/empty/error/mobile states, XSS-safe DOM rendering (`0` `innerHTML`), security headers, fail-fast env validation, clean reviewable feature branches, and a verified deploy/rollback package.

---

## Refinements Made to `spec2ship` From This Benchmark

Running this real A/B test caught two concrete improvements that were immediately rolled back into the skill:
1. **`spec2ship-build` (`B-05`):** In strict sandboxes where loopback sockets are restricted, binding `127.0.0.1` inside unit tests caused `EPERM`. Updated `B-05` to recommend keeping core unit/handler tests runnable in-process while isolating live socket/browser checks in a dedicated smoke/E2E script (`B-08`).
2. **`spec2ship-scope` (`S-06`):** Clarified that drafting `SPEC.md` and `AGENTS.md` for user review is encouraged prior to Scope Gate approval, while product code, scaffolding, and package installs remain strictly blocked until approved.

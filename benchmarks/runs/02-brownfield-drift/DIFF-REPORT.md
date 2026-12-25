# Benchmark 02 — Brownfield Feature + Doc-Drift Diff Report

**Prompt tested:** Add "Pin Note" + clean up drifted `PRD.md`, `README.md`, and deploy config on an existing v0.4 `team-notes-app` repo — see [PROMPT.md](./PROMPT.md).
**Controlled setup:** Identical messy v0.4 repo (6 hallucinated PRD/README claims, port `8080` vs `4000`, hardcoded `"dev-secret-12345"` fallback, missing `.env.example`, legacy `innerHTML` stored XSS), identical neutral builder agent, identical model. Only variable changed: **Without `spec2ship`** vs. **With `spec2ship`**.

---

## Side-by-Side Scorecard

| Dimension | Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|---|
| **Brownfield Drift Audit (`S-08`)** | Rewrote `PRD.md` **unilaterally without asking** whether Postgres/JWT/tags/PDF were unbuilt roadmap items or hallucinations. | Produced a full **S-08 Drift Report** before touching a single line of code (catching all 6 hallucinated claims, 5 undocumented features, port mismatch, hardcoded secret, and stored XSS) and got explicit user sign-off first. |
| **API & Scope Discipline** | Silently invented **3 overlapping pin endpoints** (`PATCH /pin`, `POST /pin`, `POST /unpin`), 4 extra store helpers, `npm run dev`, and bumped `package.json` to `0.5.0` unrequested. | Clean, minimal, confirmed contract: 1 endpoint (`PATCH /api/notes/:id/pin`), 1 store helper, zero unrequested scope sprawl. |
| **Database & Security** | Added `pinned` migration, fixed XSS & `ADMIN_TOKEN` — but **missed composite index** for `ORDER BY pinned DESC, id DESC`, **missed `CHECK (pinned IN (0, 1))`**, and **missed HTTP security headers**. | Added idempotent legacy migration + `CHECK (pinned IN (0, 1))` + composite index `idx_notes_archived_pinned_id` + timing-safe auth + fail-fast `ADMIN_TOKEN` + `X-Frame-Options`/`nosniff`/`no-referrer` + fixed XSS. |
| **UI States & Accessibility** | `skeleton=False`, `retry=False`, `44px=False`, `focus-visible=False`, `prefers-reduced-motion=False`, `og:title=False`. | All 6 present (`skeleton=True`, `retry=True`, `44px=True`, `focus-visible=True`, `prefers-reduced-motion=True`, `og:title=True`). |
| **Test Reliability in Sandboxes (`B-05`)** | `npm test` **failed** (`EPERM connect 127.0.0.1`) inside offline sandbox due to live socket binding in unit tests. | `npm test` **passed 9/9 in 85ms** completely in-process inside the exact same sandbox (proving our `B-05` refinement from Benchmark 01 worked immediately!). |
| **Git & Repo Hygiene** | **0 commits, 0 branches.** Left all 9 modified/untracked files dirty straight on `main`. | Clean feature branch `feat/pin-note-and-deploy-hygiene` with **3 atomic Conventional Commits** (`docs(spec)` → `chore(config)` → `feat(notes)`), `main` untouched, working tree clean. |
| **Project Truth & Ship Gate** | No `AGENTS.md`, no feature spec, no binary Ship Gate report. | Added grounded `AGENTS.md`, `docs/specs/2026-12-25-pin-note.md`, PR summary, rollback plan, and binary **`PASS` Ship Gate Report**. |

---

## Exact Git History Diff

**Without `spec2ship` (Baseline):**
```text
Branch: main
* ad06d44 (HEAD -> main) chore: existing v0.4 team-notes repo

git status --short:
 M .gitignore
 M PRD.md
 M README.md
 M package.json
 M public/index.html
 M src/db.js
 M src/server.js
 M test/notes.test.js
?? .env.example
```

**With `spec2ship`:**
```text
Branch: feat/pin-note-and-deploy-hygiene
* 6ab81e8 (HEAD -> feat/pin-note-and-deploy-hygiene) feat(notes): add pin/unpin notes with top-first ordering and accessible XSS-safe UI
* 88f5722 chore(config): reconcile drifted docs, add .env.example, /api/health, and enforce ADMIN_TOKEN
* 3d32a33 docs(spec): add AGENTS.md and grounded pin-note feature spec
* b00f2e8 (main) chore: existing v0.4 team-notes repo

git status --short:
(clean)
```

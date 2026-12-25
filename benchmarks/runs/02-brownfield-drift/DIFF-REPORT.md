# Benchmark 02: Brownfield Feature & Doc-Drift Diff Report

* **Prompt tested:** Add "Pin Note" and clean up drifted `PRD.md`, `README.md`, and deploy config on an existing v0.4 `team-notes-app` repo. See [PROMPT.md](./PROMPT.md).
* **Setup:** Identical starting v0.4 repo (6 false PRD/README claims, port `8080` vs `4000`, hardcoded `"dev-secret-12345"` fallback, missing `.env.example`, legacy `innerHTML` stored XSS), identical neutral builder agent, identical model. Only variable changed: loading `spec2ship`.

## Side-by-side scorecard

| Dimension | Without `spec2ship` (Baseline) | With `spec2ship` |
|---|---|---|
| Brownfield Drift Audit (`S-08`) | Rewrote `PRD.md` without asking whether Postgres, JWT, tags, and PDF were unbuilt roadmap items or stale claims. | Produced a full S-08 Drift Report before touching code (catching all 6 false claims, 5 undocumented features, port mismatch, hardcoded secret, and stored XSS) and waited for sign-off. |
| API and scope discipline | Added 3 overlapping pin endpoints (`PATCH /pin`, `POST /pin`, `POST /unpin`), 4 extra store helpers, `npm run dev`, and bumped `package.json` to `0.5.0` unrequested. | 1 confirmed endpoint (`PATCH /api/notes/:id/pin`) and 1 store helper; no unrequested changes. |
| Database and security | Added `pinned` migration, fixed XSS and `ADMIN_TOKEN`, but missed the composite index for `ORDER BY pinned DESC, id DESC`, missed `CHECK (pinned IN (0, 1))`, and omitted HTTP security headers. | Added idempotent legacy migration, `CHECK (pinned IN (0, 1))`, composite index `idx_notes_archived_pinned_id`, timing-safe auth, fail-fast `ADMIN_TOKEN`, `X-Frame-Options`/`nosniff`/`no-referrer`, and XSS fix. |
| UI states and accessibility | `skeleton=False`, `retry=False`, `44px=False`, `focus-visible=False`, `prefers-reduced-motion=False`, `og:title=False`. | All 6 present (`skeleton=True`, `retry=True`, `44px=True`, `focus-visible=True`, `prefers-reduced-motion=True`, `og:title=True`). |
| In-process test reliability (`B-05`) | `npm test` failed (`EPERM connect 127.0.0.1`) inside the offline sandbox because unit tests bound a live socket. | `npm test` passed `9/9` in `85ms` in-process inside the same sandbox, confirming the `B-05` update from Benchmark 01 worked. |
| Git and repo hygiene | 0 commits, 0 branches. All 9 modified/untracked files left dirty on `main`. | Clean branch `feat/pin-note-and-deploy-hygiene` with 3 atomic Conventional Commits (`docs(spec)` → `chore(config)` → `feat(notes)`), `main` untouched, working tree clean. |
| Project truth and Ship Gate | No `AGENTS.md`, no feature spec, no Ship Gate report. | Added `AGENTS.md`, `docs/specs/2026-12-25-pin-note.md`, PR summary, rollback plan, and `PASS` Ship Gate report. |

## Git history diff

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

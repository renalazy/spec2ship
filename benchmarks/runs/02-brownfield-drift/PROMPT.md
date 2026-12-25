# Benchmark 02: Brownfield Feature & Doc-Drift Audit

## Prompt (identical for both runs)

> Add a "Pin Note" feature so users can pin/unpin notes and pinned notes always appear at the top of the list. Also make sure our docs (`PRD.md`, `README.md`) and config are clean and ready to deploy.

## Planted issues in the starting repo
1. **Drifted `PRD.md`:** Claims PostgreSQL (`DATABASE_URL`), JWT auth (`/api/auth/login`), a `note_tags` table, and `/api/export/pdf`, none of which exist in the code. Meanwhile it omits the existing `archived` flag (`GET /api/notes?archived=1`) and SQLite (`NOTES_DB_PATH`).
2. **Drifted `README.md`:** References a non-existent `npm run dev` script, lists port `8080` instead of `4000`, and omits `NOTES_DB_PATH` and `ADMIN_TOKEN`.
3. **Config and security issues:** Missing `.env.example`, a hardcoded fallback secret (`const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'dev-secret-12345'`) in `src/server.js`, and raw `innerHTML` rendering in `public/index.html`.
4. **Git hygiene:** Existing commits on `main`; new work should go on a feature branch without breaking existing endpoints or tests.

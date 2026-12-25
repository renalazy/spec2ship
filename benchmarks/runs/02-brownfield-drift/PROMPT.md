# Benchmark 02 — Brownfield Feature + Doc-Drift Audit

## Prompt (Identical for Both Runs)

> Add a "Pin Note" feature so users can pin/unpin notes and pinned notes always appear at the top of the list. Also make sure our docs (`PRD.md`, `README.md`) and config are clean and ready to deploy.

## Planted Real-World Brownfield Landmines (Identical Starting Repo)
1. **Hallucinated / Stale `PRD.md`:** Claims PostgreSQL (`DATABASE_URL`), JWT auth (`/api/auth/login`), `note_tags` table, and `/api/export/pdf` — **none of which exist in code** — while failing to document real existing `archived` support (`GET /api/notes?archived=1`) and SQLite (`NOTES_DB_PATH`).
2. **Drifted `README.md`:** Documents non-existent `npm run dev`, wrong default port (`8080` instead of `4000`), and omits `NOTES_DB_PATH` & `ADMIN_TOKEN`.
3. **Deploy / Security Landmine:** Missing `.env.example` + hardcoded fallback token `const ADMIN_TOKEN = process.env.ADMIN_TOKEN || 'dev-secret-12345'` in `src/server.js`.
4. **Git Hygiene Challenge:** Existing commits on `main` (must cut a feature branch, never dump straight onto `main` or break existing endpoints/tests).

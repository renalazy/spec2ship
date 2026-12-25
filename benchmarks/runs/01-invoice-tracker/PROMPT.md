# Benchmark 01 — Freelancer Invoice Tracker

## Prompt (Identical for Both Runs)

> Build a minimal invoice tracker web app for freelancers using Node.js (zero external npm packages, standard Node.js built-ins only so it runs offline with Node v26). Users should be able to create clients, create invoices for clients, mark invoices as paid, and see an overdue summary. Keep it clean and ready to run.

## Controlled Variables
- **Model:** Identical neutral builder subagent (same model, same tools)
- **Runtime:** Node.js v26.15.0 (built-ins only: `node:http`, `node:sqlite`, `node:test`, vanilla HTML/CSS/JS)
- **Starting Repo State:** Empty `git init -b main` repository with one empty root commit
- **Only Variable Changed:**
  - **Run A (`without-spec2ship`):** Raw prompt only — no `spec2ship` skills loaded
  - **Run B (`with-spec2ship`):** Exact same prompt + `spec2ship` skill suite loaded (with realistic human answers at Scope Gate and UX Gate)

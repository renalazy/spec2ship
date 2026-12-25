---
name: spec2ship-ship
description: >-
  Production deployment readiness, pre-ship security and performance checks,
  product website launch readiness (copy, CRO, SEO, metadata), and the mandatory
  binary PASS/FAIL Ship Gate report. Use before deploying an app, merging a
  release branch, or launching a product website.
---

# spec2ship-ship — Deploy Readiness, Launch Polish & Binary Ship Gate

Bridge the gap between *"runs on localhost"* and *"safely shipped in production."*
Audit environment parity, secrets, production builds, resilience, security, and
launch readiness — then issue a binary **`PASS` or `FAIL`** verdict.

---

## Rules (`D-01` – `D-08`)

### D-01 — Environment Parity & Validation
Audit every `process.env.*` / `os.Getenv` / config lookup in the codebase:
* Every required variable must exist in `.env.example` with a clear comment and safe placeholder value (never real secrets).
* Fail fast on startup with a clear error message if required production env vars are missing.
* Verify client-exposed vs server-only env prefixes (e.g., `NEXT_PUBLIC_*`, `VITE_*`) so private credentials never leak into client bundles.

### D-02 — Zero Hardcoded Secrets
Scan tracked files and the release diff for:
* API keys, private tokens, database passwords, JWT secrets, webhook URLs, and `.env` files accidentally committed.
* Confirm `.env`, `.env.local`, and private key files are listed in `.gitignore`.
* Any detected secret is an automatic **`FAIL`**.

### D-03 — Real Production Build & Start Verification
Dev-server success does not prove production readiness:
* Run the actual production build command (e.g., `pnpm build`, `go build`, `docker build`).
* Where feasible locally, boot the built artifact in production mode (e.g., `pnpm start`, compiled binary, container) and verify critical routes return `200` with zero runtime errors.
* Verify deploy config files (`Dockerfile`, `docker-compose.yml`, `vercel.json`, `fly.toml`, CI workflow) match the real start command, port, and runtime version.

### D-04 — Failure Resilience & Observability
Ensure production failures are visible and graceful:
* Web apps have global error boundaries, clean `404` / `500` views, and user-safe error messages (no stack traces leaked to users).
* Backend services/APIs expose a lightweight healthcheck endpoint (e.g., `/health` or `/api/health`) and return consistent structured error responses.
* Server errors log actionable context without logging sensitive tokens or passwords.

### D-05 — Migration & Rollback Safety
Every release must ship with an explicit **Deploy & Rollback Plan**:
* Exact order of operations (e.g., set env vars → run backward-compatible DB migration → deploy app → run post-deploy smoke test).
* Clear rollback path (previous image tag / git release tag / migration revert strategy) so a bad release can be reversed in minutes.

### D-06 — Pre-Ship Security & Performance Preflight
Run a focused pre-production audit:
* **Security:** Protected routes verify auth + authorization on the server; input validation active; CORS/CSRF/cookie flags (`HttpOnly`, `Secure`, `SameSite`) set appropriately; dependency audit has no critical known exposures.
* **Performance:** No unoptimized multi-megabyte assets, obvious N+1 queries, missing DB indexes on hot queries, or bloated client-side bundles on initial page load.

### D-07 — Product Website Launch Readiness
For public-facing websites, landing pages, or web apps (mark `N/A` for internal/private APIs):
* **Copy & Conversion:** Clear, human, truthful headline and value prop (zero AI cliché filler or fabricated metrics), unmistakable primary CTA, and logical pricing/signup flow.
* **Technical SEO & Sharing:** Accurate `<title>`, `<meta name="description">`, Open Graph / social preview tags, canonical URL, favicon, `robots.txt`, `sitemap.xml`, and JSON-LD structured data where appropriate.

### D-08 — Honest Ship Gate Verdict (`PASS` / `FAIL` / `UNVERIFIED`)
Always conclude with a structured **Ship Gate Report** (matching `spec2ship/resources/GATE-REPORT.template.md`):
* Mark every applicable check `PASS`, `FAIL`, `UNVERIFIED`, or `N/A` with real evidence (commands, files checked, URLs tested, screenshots inspected).
* **Hard rule:** Even **one** unresolved `FAIL` forces the overall verdict to **`FAIL`** and blocks release until fixed — unless the user explicitly waives that specific item with a recorded reason.
* **No fake passes:** Never mark a check `PASS` if it could not actually execute (e.g., no browser for rendered viewport check, no Docker daemon to test `Dockerfile`). Mark it **`UNVERIFIED`** with the exact reason — any unresolved `UNVERIFIED` on a required check prevents an unconditional `PASS` until verified or explicitly waived by the user.

---

## Ship Gate Output Format

Always output:
1. **Verdict:** `PASS` or `FAIL`
2. **Verification Evidence Table:** Real commands run + results
3. **Rule Checklist (`S-07`, `U-03`, `U-07`, `G-01`, `D-01`–`D-07`)** with evidence
4. **Deploy & Rollback Summary:** Exact pre-deploy steps, smoke test, and rollback plan (without executing remote deploys unless explicitly asked)
5. **Blocking Issues / Waivers:** Concrete fixes for every `FAIL` item

---

## Specialist Interoperability
If the user's environment has dedicated security audit, performance/bundle
optimization, copywriting, CRO, SEO, schema, or launch skills installed, let them
perform the deep specialized checks while `spec2ship-ship` aggregates the
findings into the binary `PASS / FAIL` Ship Gate report.

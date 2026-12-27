---
name: spec2ship-ship
description: >-
  Production deployment readiness, pre-ship security and performance checks,
  product website launch readiness (copy, CRO, SEO, metadata), and the mandatory
  PASS/FAIL/UNVERIFIED Ship Gate report. Use before deploying an app, merging a
  release branch, or launching a product website.
---

# spec2ship-ship: Deploy readiness, launch checks, and Ship Gate

Verify environment parity, secrets hygiene, production builds, resilience, security, and launch metadata before deploying, then report a `PASS`, `FAIL`, or `UNVERIFIED` Ship Gate verdict.

## Rules (`D-01`–`D-08`)

### D-01: Environment parity and validation
Audit every `process.env.*`, `os.Getenv`, and config lookup in the codebase:
* Document every required variable in `.env.example` with a short comment and safe placeholder value (never real secrets).
* Fail fast on startup with a clear error message if required production env vars are missing.
* Check client-exposed vs. server-only env prefixes (`NEXT_PUBLIC_*`, `VITE_*`) so private credentials cannot leak into client bundles.

### D-02: Zero hardcoded secrets
Scan tracked files and the release diff for API keys, tokens, database passwords, JWT secrets, webhook URLs, and accidentally committed `.env` files. Confirm `.env`, `.env.local`, and private key files are listed in `.gitignore`. Any detected secret is an automatic `FAIL`.

### D-03: Production build and start verification
Verify the production artifact rather than stopping at dev-server success:
* Run the real production build command (`pnpm build`, `go build`, `docker build`, etc.).
* Where feasible locally, start the built artifact in production mode (`pnpm start`, compiled binary, or container) and check that critical routes return `200` with no runtime errors.
* Confirm deploy configs (`Dockerfile`, `docker-compose.yml`, `vercel.json`, `fly.toml`, CI workflows) match the real start command, port, and runtime version.

### D-04: Failure resilience and observability
Check that production failures are visible and handled safely:
* Web apps have global error boundaries, clean `404`/`500` views, and user-safe messages with no stack-trace leaks.
* Backend services and APIs expose a lightweight healthcheck endpoint (`/health` or `/api/health`) and return consistent structured error responses.
* Server errors log actionable context without logging tokens or passwords.

### D-05: Migration and rollback safety
Include an explicit **Deploy & Rollback Plan** with every release:
* Exact order of operations (set env vars → run backward-compatible database migration → deploy app → run post-deploy smoke test).
* Concrete rollback steps (previous image tag, git release tag, or migration revert strategy).

### D-06: Pre-ship security and performance check
Run a focused pre-production review:
* **Security:** Protected routes enforce auth and authorization on the server; input validation is active; CORS, CSRF, and cookie flags (`HttpOnly`, `Secure`, `SameSite`) are set properly; dependency audits show no critical known exposures.
* **Performance:** No unoptimized multi-megabyte assets, obvious N+1 queries, missing database indexes on hot queries, or heavy initial client bundles.

### D-07: Product website launch readiness
For public-facing websites, landing pages, or web apps (mark `N/A` for private/internal APIs):
* **Copy and conversion:** Direct, truthful headline and value prop (no AI cliché filler or fabricated metrics), clear primary CTA, and sensible pricing or signup flow.
* **Technical SEO and sharing:** Accurate `<title>`, `<meta name="description">`, Open Graph tags, canonical URL, favicon, `robots.txt`, `sitemap.xml`, and JSON-LD structured data where applicable.

### D-08: Honest Ship Gate verdict (`PASS` / `FAIL` / `UNVERIFIED`)
Finish with a structured **Ship Gate Report** matching `spec2ship/resources/GATE-REPORT.template.md`:
* **Pre-ship review gate (`G-06`):** Confirm an independent fresh-context code review ran after the last major code edit (via `spec2ship-git` `G-06` or an installed review skill such as `requesting-code-review`) with zero unresolved Critical or Important findings. If no independent review ran, mark `G-06` `UNVERIFIED`.
* Mark every applicable check `PASS`, `FAIL`, `UNVERIFIED`, or `N/A` with real evidence (commands run, files checked, URLs tested, screenshots inspected, review findings resolved).
* Even one unresolved `FAIL` forces the overall verdict to `FAIL` until fixed or explicitly waived by the user with a recorded reason.
* Never mark an unrun check as `PASS`. If a check could not execute (for example, no browser for rendered viewport checks, no fresh review context for `G-06`, or no Docker daemon for `Dockerfile` verification), mark it `UNVERIFIED` with the reason; an unresolved `UNVERIFIED` on a required check blocks an unconditional `PASS` until verified or waived.

## Ship Gate output format

Always include:
1. **Verdict:** `PASS`, `FAIL`, or `PASS WITH WAIVERS`
2. **Verification Evidence Table:** Real commands run and their results
3. **Rule Checklist (`S-07`, `U-03`, `U-04`, `U-07`, `G-01`, `G-06`, `D-01`–`D-07`)** with evidence
4. **Deploy & Rollback Summary:** Pre-deploy steps, smoke test, and rollback path (without running remote deploys unless asked)
5. **Blocking Issues / Waivers:** Concrete fixes for every `FAIL` or `UNVERIFIED` item

## Specialist interoperability
If dedicated security audit, performance/bundle optimization, copywriting, CRO, SEO, schema, or launch skills are installed, let them run deep checks while `spec2ship-ship` rolls the findings into the Ship Gate report.

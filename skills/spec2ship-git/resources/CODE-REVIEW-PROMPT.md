# Independent adversarial code review (`G-06`)

Run this review in a fresh subagent or separate review context after the last major code edit on a branch, before merging or running the Ship Gate. Do not rely on the builder's own memory of what it wrote.

## Inputs
1. Base and head commit SHAs (`git diff <base>...HEAD --stat` and full diff)
2. Active spec (`SPEC.md` or `docs/specs/<active-feature>.md`) and `AGENTS.md`
3. Verification command output (lint, typecheck, tests, build, `check-viewport.mjs`)

## What to check

Inspect the actual diff line by line for:

1. **Critical value and state integrity**
   * Unbounded quantities, prices, pagination sizes, or payload lengths; missing `Number.isFinite` / integer / range checks.
   * Persisted or hydrated state (`localStorage`, cookies, URL params, DB rows) accepted without schema validation, deduplication, or invalid/sold-out state guards.
   * Race conditions, stale closures, uncancelled timers/subscriptions on unmount or modal close, or state desync during soft navigation / query param changes.
2. **Spec, route, and i18n completeness**
   * Missing `[Confirmed]` requirements or unrequested `[Non-Goal]` creep.
   * New pages or dynamic routes missing `<title>`, `<meta name="description">`, `canonical`, Open Graph tags, or branded `not-found` handling.
   * Incomplete locale/i18n parity if the app supports multiple languages.
   * Stale docs: unchecked requirement boxes in `SPEC.md`, missing Change Log entry, or outdated `AGENTS.md` / `.env.example`.
3. **Caching, security, and dead files**
   * Over-broad `Cache-Control` headers (for example, immutable caching on mutable HTML or non-hashed routes).
   * Missing server-side auth, ownership checks, input sanitization, or XSS vectors (`innerHTML`, unescaped HTML).
   * Leftover unused images, dead components, debug `console.log` calls, or commented-out blocks.
4. **Interactive accessibility and edge cases**
   * Modals/drawers missing Escape-to-close, focus restoration, or background scroll lock.
   * Form errors missing field-level `aria-describedby` links or failing silently.
   * Interactive controls under `44×44px` on mobile or toasts/badges clipping on narrow screens.

## Output format

Report findings by severity, with exact `file:line` references and concrete fixes:
* **Critical (blocks merge and Ship Gate):** Data corruption, security or XSS holes, broken core flows, unvalidated critical values, crashes.
* **Important (blocks merge and Ship Gate unless waived by the user):** Missing sub-route metadata or `not-found`, broken query/state sync, timer leaks, accessibility gaps, i18n mismatches, cache misconfiguration, unused shipped assets.
* **Minor (optional polish):** Naming tweaks and small readability cleanups.

End with a verdict: `READY` (zero Critical or Important findings) or `CHANGES REQUIRED` (list blocking items).

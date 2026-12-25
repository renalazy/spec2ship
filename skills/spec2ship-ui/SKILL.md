---
name: spec2ship-ui
description: >-
  Structure-first UX blueprinting, mandatory UI states, accessibility, and
  mechanical rendered viewport verification (overflow, touch targets, mobile
  reflow, runtime errors). Use before building any frontend screen or component,
  or when auditing layout hierarchy, user flows, missing empty/loading/error/mobile
  states, or broken mobile layouts. Focuses on UX mechanics and usability — pairs
  with dedicated design/motion skills for visual aesthetics.
---

# spec2ship-ui — Structure-First UX & Mechanical Viewport Gate

Good colors cannot rescue a confusing layout or a clipped phone screen. Lock down
user flows, spatial hierarchy, and all four UI states **before** styling, then
mechanically verify the rendered page at mobile, tablet, and desktop widths with
[scripts/check-viewport.mjs](./scripts/check-viewport.mjs).

*Scope boundary:* This skill enforces **UX architecture, required states,
accessibility, and layout mechanics**. It does **not** judge visual taste or
replace dedicated aesthetic/motion skills — let visual design skills own art
direction and typography craft while `spec2ship-ui` guarantees the UI actually
works cleanly across viewports.

*(Skip this module entirely for non-UI projects such as headless APIs or CLIs.)*

---

## Rules (`U-01` – `U-08`)

### U-01 — Structure Before Styling
Before writing CSS or picking palettes, produce a concise **UX Blueprint** for
each new or changed screen:
* **User goal:** What the user is trying to accomplish here in one sentence.
* **Entry & exit flow:** Where the user arrives from and what happens on success/cancel.
* **Layout hierarchy (text wireframe):** Quick ASCII/text sketch showing navigation, primary canvas, secondary controls, and visual priority order.

### U-02 — One Primary Action Per Screen
Every screen or modal must have **one unmistakable primary action** (visually
dominant CTA or focal workspace). Secondary and destructive actions must be
clearly demoted so the user never scans a flat wall of competing buttons.

### U-03 — Four Mandatory States
Never design only the "happy populated desktop" state. Explicitly define and
implement all four states for every data-driven or interactive view:
1. **Loading:** Skeletons or inline progress that preserve layout geometry (no jarring layout shift).
2. **Empty:** Clear explanation of why nothing is here + direct action to create/start the first item.
3. **Error:** Plain-language cause + actionable recovery (retry button, field correction, or fallback) — never a silent failure or raw stack trace.
4. **Populated:** Handles realistic content lengths (long names, 0 vs 1 vs 100 items, truncation/wrapping) cleanly.

### U-04 — Responsive & Touch First (Mechanically Verified)
Define how layouts reflow across mobile (`375px`), tablet (`768px`), and desktop
(`1280px+`) in the blueprint, and **verify them in a real browser** using
[scripts/check-viewport.mjs](./scripts/check-viewport.mjs):
```bash
node <path-to-spec2ship-ui>/scripts/check-viewport.mjs \
  --url http://127.0.0.1:<port>/ \
  --viewports 375x812,768x1024,1280x800
```
* **Zero horizontal overflow or clipped content** (`scrollWidth <= innerWidth`, flexible `minmax(0, 1fr)` grids).
* **Touch targets:** Hard minimum `24×24px` (WCAG 2.5.8 — fails gate); recommended `44×44px` on mobile touch controls (warns if below).
* **Mobile inputs:** `>= 16px` font size so iOS Safari does not zoom on focus.
* **Mandatory screenshot review:** Open and inspect every screenshot saved by `check-viewport.mjs` (mechanical checks catch overflow, tiny targets, and JS errors; visual review catches duplicated fields, cramped layouts, and clipping).
* **No fake `PASS`:** Exit `0` = `PASS`, exit `1` = `FAIL` (must fix and re-run), exit `2` = `UNVERIFIED` (e.g., no Chromium browser available). Never mark `U-04` as `PASS` from reading CSS statically.

### U-05 — Consistent Design Tokens
Lock a disciplined visual system (or match the existing repo's design system in
brownfield mode) instead of ad-hoc magic values:
* **Typography:** Clear scale (display, heading, body, caption/mono) with comfortable line-height (`1.45–1.6` for prose) and tabular numerals (`tabular-nums`) for data/prices/dates.
* **Spacing:** Consistent spacing ladder (e.g., 4px/8px grid) with generous breathing room between distinct groups and tighter spacing inside related groups.
* **Color:** One clear neutral surface ladder, one primary accent, and semantic status colors (success, warning, destructive) — never competing accents on the same screen.

### U-06 — No Generic AI Slop
Explicitly reject weak AI UI defaults:
* No gratuitous dark-mode neon glow or purple-to-blue gradients without brand intent.
* No default 3-column icon-in-a-colored-box card grids where a clean list, table, or editorial layout communicates faster.
* No nested cards-inside-cards-inside-cards clutter.
* No fabricated testimonials, fake customer logos, or invented vanity stats ("99.99% uptime", "10,000+ teams").
* No decorative badges/pills slapped onto every heading.

### U-07 — Accessible Interactive Craft
Every shipped interface must pass mechanical usability & accessibility checks:
* Text contrast `>= 4.5:1` for body copy (`>= 3:1` for large text and UI borders/icons).
* Visible `:focus-visible` rings on every interactive control; full keyboard reachability (Tab, Enter/Space, Escape to close dialogs/popovers).
* Semantic HTML (`button` vs `a`, landmark regions, real `<label>` linked to inputs, `aria-live` for dynamic feedback).
* Clear hover, active/pressed, disabled, and pending/submitting states so every click gives immediate feedback.

### U-08 — Purposeful, Restrained Motion
Motion should clarify spatial cause-and-effect, never slow users down:
* Keep UI transitions crisp (`150–250ms` ease-out for enters/toggles; faster for exits).
* Animate compositor-friendly properties (`transform`, `opacity`) — avoid animating layout properties (`width`, `height`, `top`, `left`).
* Respect `prefers-reduced-motion: reduce`.
* Keep frequent high-velocity actions (typing, table filtering, toggling) snappy or instant.

---

## UX Gate Exit Criteria (`PASS` Requires All)

* [ ] Screen goals, navigation flows, and text wireframes drafted and approved before UI coding
* [ ] Primary action per screen is unmistakable
* [ ] Loading, empty, error, populated, and mobile reflow behaviors specified
* [ ] Design tokens (or existing brownfield design system) locked consistently
* [ ] After implementation: `scripts/check-viewport.mjs` exited `0` across `375x812`, `768x1024`, and `1280x800` **and** every saved screenshot was visually inspected (if the browser check could not run, mark `UNVERIFIED` — never `PASS`)

---

## Specialist Interoperability
`spec2ship-ui` deliberately focuses on UX mechanics, states, accessibility, and
rendered viewport checks. When dedicated aesthetic, typography, design-system, or
motion skills are installed in the user's environment, let them lead visual craft
and animation physics while `spec2ship-ui` enforces `U-01`–`U-08` and the UX Gate.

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

# spec2ship-ui: Structure-first UX and rendered viewport gate

Lock down user flows, spatial hierarchy, and all four UI states before styling, then verify the rendered page at mobile, tablet, and desktop widths with [scripts/check-viewport.mjs](./scripts/check-viewport.mjs).

*Scope boundary:* This skill covers UX architecture, required states, accessibility, and layout mechanics. It does not judge visual taste or replace dedicated aesthetic or motion skills; let visual design skills own art direction and typography craft while `spec2ship-ui` verifies that the interface works cleanly across viewports.

Skip this module for non-UI projects such as headless APIs or CLIs.

## Rules (`U-01`–`U-08`)

### U-01: Structure before styling
Before writing CSS, picking palettes, or scaffolding UI components, draw the layout in a visual wireframe:
* **User goal:** What the user is trying to do on each screen in one sentence.
* **Entry and exit flow:** Where the user arrives from and what happens on success or cancel.
* **Visual lo-fi wireframe (default for any new page or multi-section UI):** Build a throwaway grayscale HTML wireframe from [WIREFRAME.template.html](./resources/WIREFRAME.template.html) at `.spec2ship/wireframes/<slug>.html` (add `.spec2ship/` to `.gitignore`). Match the planned section ratios, media aspect ratios, and realistic copy lengths, with controls to switch widths (`1280px`, `768px`, `375px`) and all four `U-03` states (`Populated`, `Loading`, `Empty`, `Error`). Open it in a browser or render `1280x800` and `375x812` previews with [scripts/check-viewport.mjs](./scripts/check-viewport.mjs) so the user approves proportions and mobile stacking before app coding starts.
* **Optional Figma wireframes:** If Figma MCP is connected and the user prefers Figma, create or inspect editable lo-fi frames there instead of (or alongside) the HTML wireframe.
* **ASCII fallback:** Use short text wireframes only for small single-component tweaks, terminal UIs, or environments where visual preview is unavailable.

### U-02: One primary action per screen
Give each screen or modal one clear primary action (a dominant CTA or focal workspace). Demote secondary and destructive actions so the user does not face a flat row of equal buttons.

### U-03: Four mandatory states
Define and build all four states for every data-driven or interactive view:
1. **Loading:** Skeletons or inline progress indicators that preserve layout geometry and avoid layout shift.
2. **Empty:** Clear explanation of why nothing is shown plus a direct action to create the first item.
3. **Error:** Plain-language cause and an actionable recovery step (retry button, field correction, or fallback), never a silent failure or raw stack trace.
4. **Populated:** Handles realistic content lengths (long names, 0 vs. 1 vs. 100 items, wrapping or truncation) cleanly.

### U-04: Responsive and touch-first (mechanically verified)
Define mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) reflow in the blueprint, then verify the running app in a real browser with [scripts/check-viewport.mjs](./scripts/check-viewport.mjs):
```bash
node <path-to-spec2ship-ui>/scripts/check-viewport.mjs \
  --url http://127.0.0.1:<port>/ \
  --viewports 375x812,768x1024,1280x800
```
* **Zero horizontal overflow or clipped elements:** `scrollWidth <= innerWidth`, using flexible `minmax(0, 1fr)` grids.
* **Touch targets:** Hard minimum `24×24px` (WCAG 2.5.8, fails gate); recommended `44×44px` on mobile touch controls (warns if below).
* **Mobile inputs:** At least `16px` font size so iOS Safari does not zoom on focus.
* **Mandatory screenshot review:** Open and inspect every screenshot saved by `check-viewport.mjs`. Mechanical checks catch overflow, small targets, and JS errors; visual review catches duplicated fields, cramped layouts, and broken alignment.
* **No fake `PASS`:** Exit `0` = `PASS`, exit `1` = `FAIL` (fix and re-run), exit `2` = `UNVERIFIED` (for example, no Chromium browser installed). Never mark `U-04` as `PASS` from reading CSS statically.

### U-05: Consistent design tokens
Define a consistent token set (or match the existing repo's design system in brownfield mode) instead of scattering ad-hoc values:
* **Typography:** Clear scale (display, heading, body, caption/mono) with comfortable body line-height (`1.45–1.6`) and `tabular-nums` for numbers, prices, and dates.
* **Spacing:** Consistent ladder (such as a 4px/8px grid) with more space between distinct groups than inside them.
* **Color:** One neutral surface ladder, one primary accent, and semantic status colors (success, warning, destructive) without competing accents on the same screen.

### U-06: No generic AI UI defaults
Avoid boilerplate UI filler:
* Unmotivated dark-mode neon glow or purple-to-blue gradients.
* Default 3-column icon-in-box card grids where a list, table, or editorial layout reads faster.
* Nested cards inside cards inside cards.
* Fabricated testimonials, fake customer logos, or invented vanity stats ("99.99% uptime", "10,000+ teams").
* Decorative pills or badges attached to every heading.

### U-07: Accessible interactive craft
Check mechanical usability and accessibility on every interface:
* Contrast of at least `4.5:1` for body text (`3:1` for large text, borders, and UI icons).
* Visible `:focus-visible` outlines on every interactive control and full keyboard navigation (Tab, Enter/Space, Escape to close dialogs and popovers).
* Semantic HTML (`button` vs. `a`, landmarks, explicit `<label>` elements linked to inputs, `aria-live` for status feedback).
* Clear hover, active, disabled, and pending/submitting states so clicks give immediate feedback.

### U-08: Purposeful, restrained motion
Use motion to clarify state changes without slowing the user down:
* Keep UI transitions short (`150–250ms` ease-out for enters and toggles; faster for exits).
* Animate compositor-friendly properties (`transform`, `opacity`) instead of layout properties (`width`, `height`, `top`, `left`).
* Honor `prefers-reduced-motion: reduce`.
* Keep frequent actions (typing, table filtering, toggling) instant or near-instant.

## UX Gate exit criteria

* [ ] Screen goals, navigation flows, and visual lo-fi wireframes (interactive HTML from `WIREFRAME.template.html` or Figma frames; ASCII only for tiny tweaks) reviewed and approved before UI coding
* [ ] One clear primary action per screen
* [ ] Loading, empty, error, populated, and mobile reflow behaviors specified
* [ ] Design tokens (or existing brownfield design system) applied consistently
* [ ] After implementation: `scripts/check-viewport.mjs` exited `0` across `375x812`, `768x1024`, and `1280x800` and every saved screenshot was visually inspected (if the check could not run, mark `UNVERIFIED`, never `PASS`)

## Specialist interoperability
`spec2ship-ui` focuses on UX mechanics, visual lo-fi wireframing, states, accessibility, and rendered viewport checks. When Figma MCP is connected, use it for Figma frame workflows if the user prefers. When aesthetic, typography, design-system, or motion skills are installed, let them lead visual craft and animation physics while `spec2ship-ui` enforces `U-01`–`U-08` and the UX Gate.

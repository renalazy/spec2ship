# SPEC — <Project or Feature Name>

- **Date:** YYYY-MM-DD
- **Status:** `DRAFT` | `APPROVED` | `IN_PROGRESS` | `SHIPPED`
- **Scope Type:** `Greenfield` | `Brownfield Feature`

> **Grounding Rule (`S-03`):** Every requirement below is explicitly tagged:
> - `[Confirmed]` — directly stated or approved by the user
> - `[Proposed Default]` — suggested by the agent; requires explicit user approval or removal before coding starts

---

## 1. Problem & Goal
- **Who it serves:** <Target user> `[Confirmed]`
- **Core outcome:** <What the user can accomplish> `[Confirmed]`
- **Success signal:** <How we know v1 works> `[Confirmed | Proposed Default]`

## 2. Requirements (In Scope)
- [ ] <Requirement 1> `[Confirmed]`
- [ ] <Requirement 2> `[Confirmed]`
- [ ] <Requirement 3> `[Proposed Default — approve or cut]`

## 3. Explicit Non-Goals (Out of Scope for This Version)
- <Non-goal 1 — e.g., multi-currency billing, SSO, mobile native app> `[Confirmed]`
- <Non-goal 2> `[Confirmed]`

## 4. Architecture & Stack Decisions
- **Approach chosen:** <Summary of selected approach and why> `[Confirmed]`
- **Stack & host:** <Framework, DB, deploy target> `[Confirmed | Proposed Default]`
- **Visual / UX direction:** <Tone, density, key constraints> `[Confirmed | Proposed Default]`

## 5. UX Blueprint (Locked at UX Gate)
- **Primary user flows:** <Flow 1 → Flow 2>
- **Screens & primary actions:**
  - `<Screen Name>` — Primary action: `<Action>` | States: Loading / Empty / Error / Populated / Mobile
- **Layout sketch:**
  ```text
  [Header: Brand | Primary Nav | Action]
  [Main Workspace: Primary focal area]
  ```

## 6. Vertical Slice Plan
1. **Slice 1 (`feat/<slug>`):** <End-to-end verifiable vertical slice>
2. **Slice 2 (`feat/<slug>`):** <End-to-end verifiable vertical slice>
3. **Slice 3 (`feat/<slug>`):** <End-to-end verifiable vertical slice>

## 7. Spec Change Log (Anti-Drift)
- `YYYY-MM-DD`: Initial spec locked at Scope Gate.

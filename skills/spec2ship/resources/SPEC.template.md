# SPEC: <Project or Feature Name>

- **Date:** YYYY-MM-DD
- **Status:** `DRAFT` | `APPROVED` | `IN_PROGRESS` | `SHIPPED`
- **Scope Type:** `Greenfield` | `Brownfield Feature`

> **Grounding rule (`S-03`):** Tag every requirement below:
> - `[Confirmed]`: directly stated or approved by the user
> - `[Proposed Default]`: suggested by the agent; needs explicit user approval or removal before coding starts

## 1. Problem and goal
- **Who it serves:** <Target user> `[Confirmed]`
- **Core outcome:** <What the user can accomplish> `[Confirmed]`
- **Success signal:** <How we know v1 works> `[Confirmed | Proposed Default]`

## 2. Requirements (in scope)
- [ ] <Requirement 1> `[Confirmed]`
- [ ] <Requirement 2> `[Confirmed]`
- [ ] <Requirement 3> `[Proposed Default: approve or cut]`

## 3. Explicit non-goals (out of scope for this version)
- <Non-goal 1, e.g. multi-currency billing, SSO, native mobile app> `[Confirmed]`
- <Non-goal 2> `[Confirmed]`

## 4. Architecture and stack decisions
- **Approach chosen:** <Summary of selected approach and why> `[Confirmed]`
- **Stack and host:** <Framework, DB, deploy target> `[Confirmed | Proposed Default]`
- **Visual / UX direction:** <Tone, density, key constraints> `[Confirmed | Proposed Default]`

## 5. UX blueprint (locked at UX Gate)
- **Primary user flows:** <Flow 1 → Flow 2>
- **Screens and primary actions:**
  - `<Screen Name>`: primary action `<Action>` | states: Loading / Empty / Error / Populated / Mobile
- **Visual lo-fi wireframe:** `<.spec2ship/wireframes/<slug>.html or Figma frame URL>` (reviewed at `1280px` and `375px` before UI coding)

## 6. Vertical slice plan
1. **Slice 1 (`feat/<slug>`):** <End-to-end verifiable vertical slice>
2. **Slice 2 (`feat/<slug>`):** <End-to-end verifiable vertical slice>
3. **Slice 3 (`feat/<slug>`):** <End-to-end verifiable vertical slice>

## 7. Spec change log
- `YYYY-MM-DD`: Initial spec locked at Scope Gate.

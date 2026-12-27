---
name: spec2ship-git
description: >-
  Clean git branching, isolated workspaces, atomic Conventional Commits,
  verification-before-completion, spec-backed code review, and PR packaging.
  Use when planning vertical-slice branches, finishing a feature, untangling a
  messy diff on main, running a pre-merge code review, or preparing a pull request.
---

# spec2ship-git: Branching, verified commits, and independent code review

Keep each vertical slice on its own branch, verify changes with real command output, run a fresh-context code review on the diff, and package work into clean commits and PR summaries.

## Rules (`G-01`–`G-08`)

### G-01: Protect the default branch
Do not commit feature work or multi-file edits directly onto `main` or `master`:
* Before writing code for a slice, check `git status` and `git branch --show-current`.
* Cut a descriptive branch from the latest default branch:
  * `feat/<short-slug>`: new user-facing capability or vertical slice
  * `fix/<short-slug>`: bug fix
  * `chore/<short-slug>`, `refactor/<short-slug>`, `docs/<short-slug>`: maintenance
* On an existing repo with uncommitted clutter on `main`, pause and help the user stash or move it onto a feature branch before continuing.

### G-02: Isolate parallel work
When working on two independent slices or reviewing a PR mid-feature, use `git worktree` (or separate branches in clean directories) so edits do not mix across features.

### G-03: Atomic, reviewable diffs
Scope each branch and commit to one logical change:
* Keep unrelated formatting sweeps, dependency upgrades, and speculative refactors out of feature branches.
* Stage files by path instead of blind `git add -A` when unrelated untracked files exist.
* If a diff spans multiple unrelated concerns, split it into logical commits or separate branches before opening a PR.

### G-04: Conventional Commits
Format commit messages using Conventional Commits:
* `<type>(<optional-scope>): <imperative summary>`
  * Examples: `feat(invoices): add create invoice form and validation`, `fix(auth): enforce tenant check on invoice detail`, `docs(spec): sync invoice status transitions`
* Explain why in the commit body when a non-obvious trade-off was made.

### G-05: Evidence before completion
Never claim a task, fix, or branch is done, passing, or ready to merge from memory:
* Run every applicable verification command in `AGENTS.md` (lint, typecheck, unit/integration tests, production build) after the final edit.
* Report the exact commands run and actual pass/fail results. Fix failures before concluding.

### G-06: Independent adversarial code review
Before merging, pushing, or running the Ship Gate, run a fresh-context code review of the full branch diff (`git diff main...HEAD`) rather than relying on the builder agent's own self-check:
* If a dedicated code-review skill (such as `requesting-code-review`) is installed, invoke it on the diff.
* Otherwise, dispatch a fresh subagent or separate review context using [CODE-REVIEW-PROMPT.md](./resources/CODE-REVIEW-PROMPT.md).
* Audit five areas:
  1. **Critical value and state integrity:** unbounded numbers or quantities, `NaN`/`Infinity`, persisted-state validation (`localStorage`/DB hydration), duplicate keys, invalid or sold-out state transitions, uncancelled timers, and soft-navigation query sync.
  2. **Spec, route, and i18n completeness:** confirmed requirements met, no `[Non-Goal]` creep, metadata/canonical/OG and `not-found` handling on every new route, and locale parity.
  3. **Caching, security, and dead files:** cache-header scope, auth and input boundaries, unused assets, and leftover debug logs.
  4. **Interactive accessibility edge cases:** dialog focus trap and restoration, scroll lock, `aria-describedby` form errors, and `44×44px` mobile controls.
  5. **Doc sync (`S-07`):** completed checkboxes ticked in `SPEC.md`, Change Log updated, and `AGENTS.md` / `.env.example` synced.
* Grade findings as **Critical**, **Important**, or **Minor**. Any unresolved Critical or Important finding blocks both the Git Gate and the Ship Gate. If no fresh review context could run, mark `G-06` `UNVERIFIED` (never `PASS`).

### G-07: Clean PR and integration summary
Once a branch is verified and reviewed, provide a short PR/integration summary:
* **Title:** Conventional Commit-style PR title
* **Summary:** 2–4 bullets covering what changed and why
* **Verification:** Exact commands run and results
* **Deploy / Migration Notes:** Any new env vars, database migrations, or breaking changes
* **Integration choice:** Ask the user whether to open a PR, merge locally, or keep iterating on the branch.

### G-08: Explicit push and destructive-action consent
Never run `git push`, `git push --force`, `git reset --hard`, `git clean -fd`, or remote branch deletions without explicit user instruction.

## Git Gate exit criteria

* [ ] Work sits on a feature or fix branch, not `main`/`master`
* [ ] Diff is atomic and free of unrelated churn or leaked secrets
* [ ] Commits follow Conventional Commits
* [ ] All `AGENTS.md` verification commands ran after the final edit and passed
* [ ] Independent fresh-context code review (`G-06`) ran after the last major edit with zero unresolved Critical or Important findings (otherwise mark `UNVERIFIED` or `FAIL`)
* [ ] PR/integration summary delivered; no unrequested remote push performed

## Specialist interoperability
If GitHub CLI/PR plugins, worktree helpers, or dedicated code-review skills are installed, use them for PR creation, CI checks, and deeper review while `spec2ship-git` enforces `G-01`–`G-08` and the Git Gate.

---
name: spec2ship-git
description: >-
  Clean git branching, isolated workspaces, atomic Conventional Commits,
  verification-before-completion, spec-backed code review, and PR packaging.
  Use when planning vertical-slice branches, finishing a feature, untangling a
  messy diff on main, running a pre-merge code review, or preparing a pull request.
---

# spec2ship-git — Clean Branches, Verified Commits & Spec-Backed Review

Eliminate chaotic git history and "works on my machine" merges. Every vertical
slice lives on its own branch, proves itself with real command output, passes a
spec-backed diff review, and packages cleanly into a reviewable PR.

---

## Rules (`G-01` – `G-08`)

### G-01 — Protect the Default Branch
Never build features or dump multi-file edits directly onto `main` or `master`:
* Before writing code for a slice, check `git status` and `git branch --show-current`.
* Cut a clean, descriptive branch from the latest default branch:
  * `feat/<short-slug>` — new user-facing capability or vertical slice
  * `fix/<short-slug>` — bug fix
  * `chore/<short-slug>` / `refactor/<short-slug>` / `docs/<short-slug>` — maintenance
* On an existing repo with uncommitted clutter on `main`, pause and help the user safely stash or move it onto a feature branch before continuing.

### G-02 — Isolate Parallel Work
When working on two independent slices or reviewing a PR while mid-feature, use
`git worktree` (or separate branches in clean directories) so changes never
bleed across features.

### G-03 — Atomic, Reviewable Diffs
Keep every branch and commit scoped to one logical change:
* Never bundle unrelated formatting sweeps, dependency upgrades, or speculative refactors into a feature branch.
* Stage files intentionally by path rather than blind `git add -A` when unrelated untracked files exist.
* If a diff grows across multiple unrelated concerns, split it into logical commits or separate branches before opening a PR.

### G-04 — Conventional Commits
Write clear, scannable commit messages following Conventional Commits:
* `<type>(<optional-scope>): <imperative summary>`
  * Examples: `feat(invoices): add create invoice form and validation`, `fix(auth): enforce tenant check on invoice detail`, `docs(spec): sync invoice status transitions`
* Explain *why* in the commit body when trade-offs or non-obvious decisions were made.

### G-05 — Evidence Before Completion
Never claim a task, fix, or branch is "done", "passing", or "ready to merge"
based on memory or assumptions:
* Run every applicable verification command listed in `AGENTS.md` (lint, typecheck, unit/integration tests, production build) **after the final edit**.
* Report exact commands run and actual pass/fail results. Fix all failures before concluding.

### G-06 — Spec-Backed Code Review
Before merging or finishing a branch, review the full diff (`git diff main...HEAD`)
against `SPEC.md` (or the active feature spec) and check:
1. **Spec alignment:** Every `[Confirmed]` requirement for this slice is implemented; no unrequested `[Non-Goal]` creep snuck in.
2. **Doc sync (`S-07`):** `SPEC.md`, `AGENTS.md`, and `.env.example` reflect any changes introduced by this diff.
3. **Code health:** No leftover debug logs, dead code, swallowed errors, hardcoded secrets, or unhandled edge cases.
4. **Test coverage:** New behavior and bug fixes have matching verification.

### G-07 — Clean PR & Integration Summary
When a branch is verified and reviewed, deliver a concise PR/integration brief:
* **Title:** Conventional Commit-style PR title
* **Summary:** 2–4 bullets explaining what changed and why
* **Verification:** Exact commands run + results
* **Deploy / Migration Notes:** Any new env vars, DB migrations, or breaking changes
* **Integration choice:** Ask the user whether to open a PR, merge locally, or keep working on the branch.

### G-08 — Explicit Push & Destructive-Action Consent
Never run `git push`, `git push --force`, `git reset --hard`, `git clean -fd`,
or branch deletions on remote without explicit instruction from the user.

---

## Git Gate Exit Criteria (`PASS` Requires All)

* [ ] Work is on a clean feature/fix branch (not dumped onto `main`/`master`)
* [ ] Diff is atomic and free of unrelated churn or leaked secrets
* [ ] Commits follow Conventional Commits
* [ ] All `AGENTS.md` verification commands ran after the last edit and passed
* [ ] Spec-backed diff review completed with zero unresolved blocking findings
* [ ] PR / integration summary delivered; no unrequested remote push performed

---

## Specialist Interoperability
If the user's environment has GitHub CLI / PR plugins, worktree helpers, or
dedicated code-review skills installed, use them for PR creation, CI checks, and
deep review while `spec2ship-git` enforces `G-01`–`G-08` and the Git Gate.

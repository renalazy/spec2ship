---
name: spec2ship-git
description: >-
  Clean git branching, isolated workspaces, atomic Conventional Commits,
  verification-before-completion, spec-backed code review, and PR packaging.
  Use when planning vertical-slice branches, finishing a feature, untangling a
  messy diff on main, running a pre-merge code review, or preparing a pull request.
---

# spec2ship-git: Branching, verified commits, and spec-backed review

Keep each vertical slice on its own branch, verify changes with real command output, review the diff against the spec, and package work into clean commits and PR summaries.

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

### G-06: Spec-backed code review
Before merging or finishing a branch, review the full diff (`git diff main...HEAD`) against `SPEC.md` (or the active feature spec):
1. **Spec alignment:** Every `[Confirmed]` requirement for this slice is implemented, and no `[Non-Goal]` creep slipped in.
2. **Doc sync (`S-07`):** `SPEC.md`, `AGENTS.md`, and `.env.example` reflect any changes in this diff.
3. **Code health:** No leftover debug logs, dead code, swallowed errors, hardcoded secrets, or unhandled edge cases.
4. **Test coverage:** New behavior and bug fixes have matching verification.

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
* [ ] Spec-backed diff review completed with no unresolved blocking findings
* [ ] PR/integration summary delivered; no unrequested remote push performed

## Specialist interoperability
If GitHub CLI/PR plugins, worktree helpers, or dedicated code-review skills are installed, use them for PR creation, CI checks, and deeper review while `spec2ship-git` enforces `G-01`–`G-08` and the Git Gate.

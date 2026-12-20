---
name: git-workflow
description: Use Git like a professional — atomic commits, Conventional Commits messages, a simple branching model, rebase vs merge chosen deliberately, clean pull requests, git bisect, and safe recovery from mistakes with reflog. Use when committing, writing commit messages, choosing a branching strategy, resolving conflicts, cleaning history, or undoing a Git mistake.
license: MIT
metadata:
  title: Git Workflow
  topic: git
  tags: git, version-control, commits, branching, rebase, conventional-commits, pull-requests
  version: 1.0.0
  author: enigmavibes
---

# Git Workflow

Git history is documentation: it should explain why the code is the way it is, make reverting safe, and let tools like `bisect` and changelog generators work. Aim for small, atomic commits with meaningful messages, short-lived branches, and a main branch that is always releasable. Almost nothing in Git is truly lost — know how to recover before you panic.

## When to use

- Making commits and writing commit messages.
- Choosing or documenting a team branching strategy.
- Deciding between rebase, merge and squash; resolving conflicts.
- Cleaning up a branch before opening a pull request.
- Undoing a mistake: wrong commit, lost work, bad merge, leaked secret.
- Finding the commit that introduced a bug.

## When not to use

- Reviewing the content of a pull request → use `code-review`.
- Designing CI/CD pipelines around branches → a CI/CD skill fits better.
- Debugging the bug itself once bisect found the commit → use `systematic-debugging`.

## Workflow

1. **Start from an up-to-date main.** `git switch main && git pull --ff-only`, then `git switch -c feat/short-description`.
2. **Commit small and often.** One logical change per commit; it should build and pass tests. Use `git add -p` to stage hunks deliberately.
3. **Write a Conventional Commit message** (format below) explaining why.
4. **Sync with main regularly** (at least daily): `git fetch && git rebase origin/main` on your private branch.
5. **Clean up before review.** `git rebase -i origin/main` to squash fixups, reorder and reword; or use `git commit --fixup=<sha>` + `git rebase -i --autosquash`.
6. **Push and open a small PR** (< ~400 lines) with a clear description. Use `git push --force-with-lease` after rewriting your own branch — never plain `--force`.
7. **Merge with the team's chosen strategy** once CI is green and review is approved; delete the branch.

## Best practices

### Commits

- **Make commits atomic.** One reason to change per commit: don't mix a rename, a refactor and a bug fix. Atomic commits are easy to review, revert and cherry-pick.
- **Every commit on main should build and pass tests,** or `git bisect` becomes unreliable.
- **Never commit secrets, build outputs, or large binaries.** Maintain `.gitignore`; use a pre-commit secret scanner (gitleaks, trufflehog); use Git LFS for large assets.
- **Review your staged diff** with `git diff --staged` before committing.

### Commit messages (Conventional Commits)

- **Format:** `type(scope): imperative summary` — max ~72 characters, no trailing period. Types: `feat`, `fix`, `docs`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Body explains why and what changed in behaviour,** wrapped at 72 columns, separated by a blank line. The diff already shows how.
- **Footer for metadata:** `Closes #123`, `BREAKING CHANGE: …` (or `feat!:`), `Refs: INC-42`.
- **Imperative mood:** "add retry to webhook sender", not "added" or "adds".
- **This enables automation:** semantic versioning and changelogs via semantic-release, release-please or changesets.

### Branching

- **Default to trunk-based development:** short-lived branches (hours to 2 days) off `main`, merged often, with feature flags for unfinished work. It minimizes merge pain and fits continuous delivery.
- **Use GitFlow-style release branches only when you must support several released versions** (on-prem, mobile, libraries with LTS).
- **Name branches by type and intent:** `feat/invoice-export`, `fix/login-redirect-loop`, `chore/bump-node-22`.
- **Protect main:** required reviews, required status checks, no direct pushes, linear history if you squash/rebase.

### Rebase vs merge vs squash

- **Rebase your private branch onto main** to keep history linear and conflicts small. Never rebase commits others have based work on.
- **Squash-merge** when PR commits are messy WIP — one PR = one commit on main. Keep the PR title a Conventional Commit.
- **Rebase-merge** when each commit in the PR is atomic and meaningful.
- **Merge commits** for long-lived integration (release branches back into main) where preserving the topology matters.
- **Pick one default per repo** and configure it in the hosting platform so history stays consistent.

### Conflicts

- **Sync often to keep conflicts small.** Most painful conflicts come from week-old branches.
- **Enable `rerere`** (`git config --global rerere.enabled true`) so Git remembers resolutions during repeated rebases.
- **Use `git config --global merge.conflictstyle zdiff3`** to see the common ancestor in conflict markers.
- **After resolving, run tests** — a clean textual merge can still be a semantic conflict.

### Finding and fixing mistakes

- **`git reflog` is your safety net.** It records every HEAD movement for ~90 days; `git reset --hard HEAD@{3}` or `git branch rescue <sha>` restores "lost" commits.
- **Undo the last commit but keep changes:** `git reset --soft HEAD~1`.
- **Fix the last commit message or add a forgotten file (unpushed):** `git commit --amend`.
- **Undo a pushed commit safely:** `git revert <sha>` — creates a new commit; never rewrite shared history.
- **Discard local changes to a file:** `git restore path`; unstage: `git restore --staged path`.
- **Park work:** `git stash push -m "wip: parser"`; or better, a WIP commit on a branch.
- **Find a regression:** `git bisect start; git bisect bad; git bisect good <tag>; git bisect run <test-cmd>`.
- **Find when a string appeared:** `git log -S "functionName" --oneline`; who changed a line: `git blame -w -C path`.
- **Leaked a secret?** Rotate the credential first (it's compromised the moment it's pushed), then purge history with `git filter-repo` if required, and force-push with coordination.

## Checklist

- [ ] Branch created from up-to-date main with a descriptive name.
- [ ] Commits are atomic and each one builds and passes tests.
- [ ] Messages follow `type(scope): summary` with a why-focused body.
- [ ] No secrets, generated files or large binaries committed.
- [ ] Branch rebased on latest main; fixups squashed.
- [ ] `--force-with-lease` used (never `--force`) on own branch only.
- [ ] PR is small, described, and CI is green.
- [ ] Merged with the repo's standard strategy; branch deleted.

## Examples

### Commit messages

```text
❌ fixed stuff
❌ WIP
❌ Update UserService.ts

✅ fix(auth): prevent redirect loop when session cookie is expired

The middleware redirected to /login, which itself required a valid
session, looping until the browser aborted. Treat /login and /logout
as public routes and clear the stale cookie before redirecting.

Closes #482
```

```text
✅ feat(api)!: return amounts as integer cents

BREAKING CHANGE: `amount` fields in /v2/invoices are now integers in
cents instead of decimal strings. Clients must divide by 100.
```

### Cleaning a branch before review

```bash
git fetch origin
git commit --fixup=3f2a1bc          # attach a fix to an earlier commit
git rebase -i --autosquash origin/main
git push --force-with-lease
```

### Recovering after a bad reset

```bash
git reset --hard HEAD~3        # oops, lost three commits
git reflog                     # find "commit: feat(export): add CSV" → a1b2c3d
git reset --hard a1b2c3d       # restored
```

## Anti-patterns

- ❌ One giant commit "implement feature" with 40 files → ✅ a series of atomic, reviewable commits.
- ❌ `git push --force` to a shared branch → ✅ `git revert` on shared history; `--force-with-lease` only on your own branch.
- ❌ Long-lived feature branches drifting for weeks → ✅ short branches + feature flags.
- ❌ Merging main into your feature branch 15 times → ✅ rebase your private branch onto main.
- ❌ `git add .` blindly → ✅ `git add -p` and review the staged diff.
- ❌ Deleting and re-cloning the repo after a mistake → ✅ `git reflog` and recover.

## Output format

For commit messages: give the full message (subject, body, footer) ready to paste. For workflows or fixes: give the exact command sequence in a `bash` block with a one-line comment per step, warn explicitly before any history-rewriting or destructive command, and state whether the branch is shared. For strategy questions: recommend one approach with 2–3 reasons tied to the team's release model.

## References

- Conventional Commits 1.0.0 specification
- Pro Git (Scott Chacon, Ben Straub)
- trunkbaseddevelopment.com
- Git documentation: `git-rebase`, `git-reflog`, `git-bisect`, `git-filter-repo`

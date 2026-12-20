---
name: Clean Git History
slug: clean-git-history
domain: git
description: Commit and branch so history stays useful.
keywords: git, commit, branch, rebase, version control
models: all
version: 1.0.0
---

## When to use
Any work tracked in git.

## Practices
- One logical change per commit; present-tense, imperative subject <=50 chars.
- Explain *why* in the body, not *what* (the diff shows what).
- Branch per feature/fix; rebase to keep a linear, readable history.
- Never force-push a shared branch; never commit secrets or large binaries.
- Use `git bisect` to locate a regression.

## Pitfalls
- "fix", "wip", "stuff" commit messages.
- Mixing refactor + feature in one commit.

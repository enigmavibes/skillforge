---
name: Effective Code Review
slug: effective-code-review
domain: code-review
description: Review pull requests fast, kindly and usefully.
keywords: code review, pull request, feedback, pr
models: all
version: 1.0.0
---

## When to use
Reviewing a teammate's pull request.

## How to do it well
- Review for correctness, security and clarity — not style a linter can catch.
- Comment on the code, never the person; ask questions instead of demands.
- Distinguish blocking issues from nits (prefix nits with "nit:").
- Pull the branch and run it for anything non-trivial.
- Approve when it's better than before, not when it's perfect.

## Pitfalls
- Bikeshedding formatting while missing a real bug.
- Giant PRs — ask to split anything over ~400 lines.

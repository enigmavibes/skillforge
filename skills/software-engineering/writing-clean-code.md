---
name: Writing Clean Code
slug: writing-clean-code
domain: software-engineering
description: Make code readable, simple and easy to change.
keywords: clean code, readability, refactoring, naming
models: all
version: 1.0.0
---

## When to use
Writing or reviewing any code that others (or future you) will read.

## Principles
- Name things for intent, not type: `activeUsers` not `arr`.
- Keep functions small and single-purpose; one level of abstraction each.
- Prefer early returns over nested conditionals.
- Delete dead code and commented-out blocks; version control remembers.
- Make the common path obvious; push edge cases to the edges.

## Pitfalls
- Clever one-liners that need a comment to understand.
- Premature abstraction — wait for the third repetition (rule of three).

---
name: Safe Refactoring
slug: safe-refactoring
domain: refactoring
description: Improve code structure without changing behaviour.
keywords: refactoring, clean code, tests, maintainability
models: all
version: 1.0.0
---

## Practices
- Have tests (or add them) before you refactor; keep behaviour identical.
- Make small, reversible steps; commit after each green run.
- Rename for clarity, extract functions, remove duplication (rule of three).
- Refactor separately from feature changes.

## Pitfalls
- Big-bang rewrites; mixing refactor + behaviour change so you can't tell what broke.

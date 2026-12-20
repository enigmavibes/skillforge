---
name: Writing Good Tests
slug: writing-good-tests
domain: testing
description: Write tests that catch bugs and survive refactors.
keywords: testing, unit test, tdd, coverage
models: all
version: 1.0.0
---

## When to use
Adding tests for new or existing behaviour.

## Principles
- Test behaviour and public API, not implementation details.
- One logical assertion per test; name it after what it verifies.
- Arrange–Act–Assert structure; keep setup minimal and explicit.
- Cover the edge cases: empty, boundary, error, concurrency.
- Make tests deterministic — no real time, network or randomness.

## Pitfalls
- Chasing 100% coverage with tests that assert nothing meaningful.
- Brittle tests coupled to internals that break on every refactor.

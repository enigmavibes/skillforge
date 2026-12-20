---
name: Concurrency Without Bugs
slug: concurrency-without-bugs
domain: concurrency
description: Reason about parallel code safely.
keywords: concurrency, threads, race condition, async, locks
models: all
version: 1.0.0
---

## Practices
- Share nothing when you can (message passing, immutability).
- Protect shared mutable state with one clear lock; keep critical sections tiny.
- Always acquire locks in the same order to avoid deadlock.
- Make operations idempotent; use timeouts and cancellation.

## Pitfalls
- Data races (use a race detector); deadlocks; assuming operations are atomic when they aren't.

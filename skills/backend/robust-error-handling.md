---
name: Robust Error Handling
slug: robust-error-handling
domain: backend
description: Handle failures without corrupting state or hiding bugs.
keywords: error handling, exceptions, backend, reliability
models: all
version: 1.0.0
---

## When to use
Any code that can fail (I/O, network, parsing).

## Principles
- Fail fast and loud in development; degrade gracefully in production.
- Catch only what you can handle; let the rest propagate with context.
- Never swallow errors silently (no empty catch).
- Make operations idempotent and retries safe; use timeouts on all I/O.
- Log actionable detail (ids, inputs) — never secrets.

## Pitfalls
- Catching `Exception` and returning null; losing the stack trace.

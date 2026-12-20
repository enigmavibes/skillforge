---
name: Idiomatic Go
slug: idiomatic-go
domain: go
description: Write simple, concurrent Go.
keywords: go, golang, concurrency, goroutine
models: all
version: 1.0.0
---

## Practices
- Handle every error explicitly; wrap with context (`fmt.Errorf("...: %w", err)`).
- Keep interfaces small and defined by the consumer.
- Use goroutines + channels for concurrency; a mutex is fine for simple shared state.
- Accept interfaces, return structs; `defer` for cleanup.

## Pitfalls
- Ignoring errors with `_`; goroutine leaks (no cancellation); data races (run `-race`).

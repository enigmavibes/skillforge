---
name: TypeScript Typing
slug: typescript-typing
domain: typescript
description: Use the type system to catch bugs, not fight it.
keywords: typescript, types, generics, type safety
models: all
version: 1.0.0
---

## Practices
- Prefer precise types over `any`; use `unknown` at boundaries and narrow.
- Model domain with union types + discriminated unions; let the compiler enforce exhaustiveness.
- Derive types (`ReturnType`, `keyof`, generics) instead of duplicating shapes.
- Enable `strict`; treat `null`/`undefined` explicitly.

## Pitfalls
- `as` casts that lie to the compiler; overly clever conditional types no one can read.

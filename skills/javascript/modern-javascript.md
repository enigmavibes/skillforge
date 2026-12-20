---
name: Modern JavaScript
slug: modern-javascript
domain: javascript
description: Write clean, async-safe JavaScript.
keywords: javascript, js, async, await, es6
models: all
version: 1.0.0
---

## Practices
- `const` by default, `let` when reassigning, never `var`.
- Use async/await with try/catch; always handle promise rejections.
- Prefer array methods (map/filter/reduce) and optional chaining (`?.`).
- Keep modules small; avoid mutating shared state.

## Pitfalls
- Forgetting `await` (unhandled promise); `==` vs `===`; blocking the event loop.

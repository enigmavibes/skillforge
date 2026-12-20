---
name: Rust Ownership
slug: rust-ownership
domain: rust
description: Work with the borrow checker, not against it.
keywords: rust, ownership, borrow, memory safety
models: all
version: 1.0.0
---

## Practices
- Let ownership move; borrow (`&`) for read, `&mut` for exclusive write.
- Model errors with `Result` + `?`; avoid `unwrap()` outside tests/prototypes.
- Use enums + pattern matching to make invalid states unrepresentable.
- Reach for `Rc`/`Arc`/`RefCell` only when the design truly needs shared ownership.

## Pitfalls
- Fighting the borrow checker with clones everywhere; `unwrap()` in production paths.

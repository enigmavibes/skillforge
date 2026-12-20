---
name: rust
description: Write idiomatic, safe Rust that works with the borrow checker, models errors with Result and the ? operator, uses enums and pattern matching for state, and picks the right smart pointer. Use when writing or reviewing Rust, fighting borrow-checker errors, designing error types, choosing Rc/Arc/RefCell/Mutex, or setting up cargo and clippy.
license: MIT
metadata:
  title: Rust
  topic: rust
  tags: rust, ownership, borrowing, cargo, clippy, error-handling, traits
  version: 1.0.0
  author: enigmavibes
---

# Rust

Write Rust that leans on the type system instead of fighting it. Ownership decides who frees what, borrows decide who may read or write when, `Result` makes failure explicit, and enums make illegal states unrepresentable. When the borrow checker complains, treat it as design feedback first — restructure data flow before reaching for `clone()`, `Rc<RefCell<…>>` or `unsafe`.

## When to use

- Writing a Rust binary, library, CLI or async service.
- Resolving borrow-checker or lifetime errors.
- Designing error types and propagation for a crate.
- Choosing between `Box`, `Rc`, `Arc`, `RefCell`, `Mutex`, `RwLock`, `Cow`.
- Reviewing Rust for idiom, panics, unnecessary allocation or `unsafe`.

## When not to use

- Simple glue scripts where a GC language is faster to write → `python` or `go`.
- Container image for the binary → `dockerfile-best-practices`.

## Workflow

1. **Set up cargo.** `cargo new --lib name` or `--bin`; set `edition = "2024"` and `rust-version` (MSRV) in `Cargo.toml`.
2. **Model the domain with types:** structs for data, enums for alternatives and states, newtypes for units and IDs.
3. **Decide ownership at API boundaries.** Take `&str`/`&[T]` to read, `&mut T` to modify, `T` (owned) when you store or consume it. Return owned values.
4. **Define errors:** `thiserror` enum in libraries, `anyhow::Result` with `.context()` in applications.
5. **Implement, letting `?` propagate errors;** reserve `unwrap`/`expect` for tests and proven invariants.
6. **Gate:** `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo test`, `cargo deny check` / `cargo audit`. Use `cargo miri test` for any `unsafe`.

## Best practices

### Ownership and borrowing

- **Borrow by default in parameters.** `fn total(items: &[Item]) -> u64` accepts a `Vec`, array or slice. Use `impl AsRef<str>` or `impl Into<String>` for flexible owned inputs.
- **Clone deliberately, not reflexively.** A `clone()` to silence the checker is acceptable for small, cheap data or at a cold path — flag it otherwise and reconsider the data flow.
- **Shorten borrows.** Many errors disappear when you compute a value into a local, end the borrow, then mutate. Non-lexical lifetimes help, but scoping still matters.
- **Use indices or IDs instead of references** for graph-like data (arena + `usize` handles) rather than self-referential structs.
- **Elide lifetimes where possible;** name them only when a returned reference ties to a specific input.
- **`Cow<'_, str>`** when a function usually returns borrowed data but sometimes must allocate.

### Errors

- **Libraries: a `thiserror` enum** with variants callers can match on, `#[from]` for wrapped sources, and messages without trailing punctuation.
- **Applications: `anyhow` (or `eyre`)** with `.context("reading config")` at each layer, printed once in `main`.
- **No `unwrap()` on input-derived data.** Use `?`, `ok_or_else`, or `expect("invariant: …")` with the reason when it truly cannot fail.
- **`main` can return `Result<(), anyhow::Error>`** for a clean exit code and error chain.
- **Panics are for bugs.** Index out of bounds, broken invariants. Validate inputs and return errors instead.

### Enums, matching and traits

- **Make states explicit:** `enum Conn { Idle, Connecting { attempt: u8 }, Ready(Session) }` instead of booleans plus `Option`s.
- **Exhaustive `match` with no wildcard** for your own enums, so new variants break compilation where they must be handled. Use `#[non_exhaustive]` on public enums you may extend.
- **Use `if let … else` / `let … else`** for single-pattern early returns.
- **Derive the standard traits** (`Debug, Clone, PartialEq, Eq, Hash, Default`) where meaningful; implement `Display` for user-facing types; implement `From` for conversions.
- **Static dispatch (`impl Trait`/generics) by default,** `dyn Trait` when you need heterogeneous collections or to cut compile time/binary size.

### Shared ownership and interior mutability

| Need | Single thread | Multi-thread |
|---|---|---|
| Shared ownership, read-only | `Rc<T>` | `Arc<T>` |
| Shared + mutation | `Rc<RefCell<T>>` | `Arc<Mutex<T>>` / `Arc<RwLock<T>>` |
| Simple counters/flags | `Cell<T>` | atomics (`AtomicU64`) |
| One-time init | `OnceCell` | `OnceLock` / `LazyLock` |

- **Reach for these only after restructuring fails.** `Rc<RefCell>` moves borrow errors to runtime panics.
- **Hold a `Mutex` guard for the shortest scope** and never across `.await` (use `tokio::sync::Mutex` only if you must hold it across awaits).
- **Break `Rc` cycles with `Weak`** (parent pointers, observers).

### Async and performance

- **Tokio is the default runtime.** Do not block inside async code: use `tokio::task::spawn_blocking` for CPU work or blocking I/O.
- **Prefer iterators** (`iter().filter().map().collect()`) — they compile to tight loops and avoid bounds checks.
- **Preallocate** with `Vec::with_capacity` when the size is known; avoid `String` building in hot loops with `format!`.
- **Profile before optimising** (`cargo flamegraph`, `criterion` benchmarks) and build with `--release`.

### Unsafe

- **Avoid `unsafe` in application code.** In libraries, isolate it in a small module, document each block with a `// SAFETY:` comment stating the invariant, and test with Miri.

## Checklist

- [ ] `cargo fmt`, `cargo clippy -D warnings` clean; edition and MSRV set.
- [ ] Function parameters borrow unless ownership is required.
- [ ] No `unwrap()`/`expect()` on fallible input outside tests.
- [ ] Library errors are a typed enum; app errors carry context.
- [ ] Domain states are enums; matches on own enums are exhaustive.
- [ ] `clone()`, `Rc<RefCell>` and `Arc<Mutex>` each justified.
- [ ] No blocking calls inside async tasks; no lock held across `.await`.
- [ ] Every `unsafe` block has a `// SAFETY:` comment and Miri coverage.
- [ ] `cargo audit`/`cargo deny` in CI.

## Examples

### Before: panics and stringly states

```rust
fn load(path: String) -> Config {
    let text = std::fs::read_to_string(path).unwrap();
    let port: u16 = text.lines().next().unwrap().parse().unwrap();
    Config { port, connected: false, error: None }
}
```

### After: typed errors, borrowed input, explicit state

```rust
use std::{fs, num::ParseIntError, path::Path};
use thiserror::Error;

#[derive(Debug, Error)]
pub enum ConfigError {
    #[error("reading {path}")]
    Io { path: String, #[source] source: std::io::Error },
    #[error("config file is empty")]
    Empty,
    #[error("invalid port")]
    Port(#[from] ParseIntError),
}

#[derive(Debug, Clone, PartialEq, Eq)]
pub struct Config { pub port: u16 }

pub enum Conn { Disconnected, Connected { peer: String }, Failed(String) }

pub fn load(path: &Path) -> Result<Config, ConfigError> {
    let text = fs::read_to_string(path)
        .map_err(|source| ConfigError::Io { path: path.display().to_string(), source })?;
    let first = text.lines().next().ok_or(ConfigError::Empty)?;
    Ok(Config { port: first.trim().parse()? })
}
```

### Borrow-checker fix by restructuring

```rust
// error: cannot borrow `scores` as mutable because it is also borrowed as immutable
// let best = scores.iter().max().unwrap(); scores.push(*best + 1);
let best = scores.iter().copied().max().unwrap_or(0); // copy out, borrow ends here
scores.push(best + 1);
```

## Anti-patterns

- ❌ `.unwrap()` everywhere → ✅ `?` with typed or contextual errors.
- ❌ `fn f(s: &String)` / `fn g(v: &Vec<T>)` → ✅ `&str` / `&[T]`.
- ❌ `.clone()` sprinkled to satisfy the checker → ✅ restructure borrows, pass references, or use indices.
- ❌ `Rc<RefCell<…>>` as the default architecture → ✅ clear ownership tree with message passing or IDs.
- ❌ `match x { … _ => {} }` on your own enum → ✅ list every variant.
- ❌ `std::sync::Mutex` guard held across `.await` → ✅ scope the guard or redesign with channels.
- ❌ `Box<dyn Error>` in a public library API → ✅ a concrete error enum.

## Output format

When writing code: give compiling code with `use` statements and the `Cargo.toml` dependencies needed, then explain ownership decisions in 2–4 bullets. When fixing a compiler error: quote the error, explain in one or two sentences what the borrow checker is protecting against, then show the minimal restructuring. When reviewing: order Soundness/`unsafe` → Panics/errors → Ownership/allocation → Idiom.

## References

- The Rust Programming Language ("the Book") and Rust by Example
- Rust API Guidelines
- Clippy lint list
- "Rust for Rustaceans" by Jon Gjengset

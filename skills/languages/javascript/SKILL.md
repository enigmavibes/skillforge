---
name: javascript
description: Write modern, correct JavaScript for Node.js and the browser with ES modules, disciplined async/await error handling, immutable data and an accurate model of the event loop. Use when writing or reviewing JS, debugging promise or timing bugs, structuring a Node project, or modernising legacy callback or CommonJS code.
license: MIT
metadata:
  title: JavaScript
  topic: javascript
  tags: javascript, nodejs, async, esm, promises, event-loop, ecmascript
  version: 1.0.0
  author: enigmavibes
---

# JavaScript

Write JavaScript that behaves predictably: ES modules, `const` by default, explicit async control flow where every promise is awaited or deliberately handled, no shared mutable state, and an honest model of the single-threaded event loop. Target the current Node LTS (22/24) and evergreen browsers; reach for TypeScript when the codebase is larger than a script.

## When to use

- Writing Node.js services, CLIs, scripts or browser code in plain JavaScript.
- Debugging unhandled rejections, race conditions, "why is this undefined", or ordering bugs.
- Converting callbacks/`.then` chains to async/await, or CommonJS to ESM.
- Reviewing JS for correctness, readability and performance traps.

## When not to use

- Typing questions, generics, `tsconfig` → use `typescript`.
- Framework-specific architecture (React, Vue, Next) → use the web/front-end skills.
- Untrusted-input handling as a security concern → `secure-coding`.

## Workflow

1. **Identify the runtime and module system.** Node version (`node -v`, `engines` field), `"type": "module"` in `package.json`, browser targets.
2. **Sketch the async flow.** Which operations are independent (run concurrently) and which depend on each other (sequential)? Where can things fail, and who handles it?
3. **Write small pure functions** for logic and keep I/O (fs, network, DOM) at the edges.
4. **Handle every promise:** `await` it, return it, or attach a handler. Add timeouts with `AbortSignal.timeout(ms)` for network calls.
5. **Test with `node --test`** (built-in) or Vitest; use fake timers for time-dependent code.
6. **Lint** with ESLint flat config (`@eslint/js` recommended + `no-floating-promises` via typescript-eslint if using types), format with Prettier or Biome.

## Best practices

### Language fundamentals

- **`const` by default, `let` when reassigned, never `var`.** Block scoping removes a class of closure-in-loop bugs.
- **Strict equality `===`.** The only accepted loose comparison is `x == null` to test null-or-undefined, and only if the team agrees.
- **Optional chaining and nullish coalescing:** `user?.address?.city ?? 'unknown'`. Do not use `||` for defaults when `0`, `''` or `false` are valid values.
- **Prefer immutable updates:** spread (`{ ...obj, key }`), `structuredClone` for deep copies, and the ES2023 non-mutating array methods `toSorted`, `toReversed`, `toSpliced`, `with`.
- **Use array methods for transforms** (`map`, `filter`, `find`, `some`, `every`, `flatMap`, `Object.groupBy`), and a `for…of` loop when you need `await`, `break` or several side effects. Avoid `reduce` when a loop is clearer.
- **Use `Map`/`Set`** for dynamic keys and membership; plain objects for fixed-shape records. Never use an object as a dictionary of user-controlled keys (prototype pollution).
- **Numbers are IEEE-754 doubles.** Money in integer cents or a decimal library; `BigInt` beyond 2^53; `Number.isInteger`, `Number.isNaN` instead of the global `isNaN`.

### Async and errors

- **Use async/await, not raw `.then` chains or callbacks.** Wrap legacy callbacks with `util.promisify` or the `node:fs/promises` APIs.
- **Run independent work concurrently:** `await Promise.all([a(), b()])`. Use `Promise.allSettled` when partial failure is acceptable. Sequential `await` in a loop is a latency bug unless order matters.
- **Bound concurrency** for large batches (e.g. a small pool of 5–10 workers, or `p-limit`) to avoid exhausting sockets or rate limits.
- **Never leave a floating promise.** An un-awaited rejected promise crashes Node (unhandled rejections are fatal since Node 15).
- **Throw `Error` objects, never strings,** and add context with `new Error('loading config failed', { cause: err })`.
- **Support cancellation** with `AbortController`; pass `signal` to `fetch`, timers (`node:timers/promises`) and your own functions.
- **`try/finally` for cleanup;** in modern runtimes, `using`/`await using` with `Symbol.dispose` where available.

### Event loop

- **Order of execution:** synchronous code → microtasks (promise callbacks, `queueMicrotask`) → macrotasks (timers, I/O). `process.nextTick` runs before other microtasks in Node.
- **Never block the loop.** CPU work over ~50 ms (large JSON, crypto, image work) belongs in a `worker_threads` Worker or a separate service. Sync fs calls only at startup.
- **Do not use `setTimeout(fn, 0)` to "fix" ordering bugs;** find the real dependency and await it.

### Node specifics

- **ESM first:** `"type": "module"`, `import` with file extensions, `import.meta.dirname` (Node 20.11+) instead of `__dirname`.
- **Use the `node:` prefix** for built-ins (`node:fs/promises`, `node:path`).
- **Built-ins before dependencies:** global `fetch`, `node --test`, `node --watch`, `--env-file=.env`, `util.parseArgs`, `crypto.randomUUID()`.
- **Commit the lockfile and install with `npm ci`** in CI and Docker.
- **Graceful shutdown:** listen for `SIGTERM`, stop accepting work, drain, then exit.

## Checklist

- [ ] ESM modules, `node:` prefixed built-ins, `engines` field set.
- [ ] No `var`, no `==` (except agreed `== null`), no mutation of function arguments.
- [ ] Every promise awaited, returned or explicitly handled; no async callbacks passed to `forEach`.
- [ ] Independent async work runs concurrently; large batches have bounded concurrency.
- [ ] Network calls have timeouts/abort signals.
- [ ] Errors are `Error` instances with `cause`; no swallowed `catch {}`.
- [ ] No CPU-heavy synchronous work on the request path.
- [ ] Tests run with `node --test` or Vitest; lint and format clean.

## Examples

### Before: sequential, floating promise, swallowed errors

```js
const fs = require('fs');
async function loadAll(ids) {
  const out = [];
  ids.forEach(async (id) => {
    const res = await fetch('https://api.example.com/items/' + id);
    out.push(await res.json());
  });
  fs.writeFile('out.json', JSON.stringify(out), () => {});
  return out; // always []
}
```

### After: concurrent, bounded, every failure surfaced

```js
import { writeFile } from 'node:fs/promises';

async function fetchItem(id, { signal }) {
  const res = await fetch(`https://api.example.com/items/${encodeURIComponent(id)}`, { signal });
  if (!res.ok) throw new Error(`item ${id}: HTTP ${res.status}`);
  return res.json();
}

export async function loadAll(ids, { concurrency = 8, timeoutMs = 10_000 } = {}) {
  const signal = AbortSignal.timeout(timeoutMs);
  const results = new Array(ids.length);
  let next = 0;
  const worker = async () => {
    while (next < ids.length) {
      const i = next++;
      results[i] = await fetchItem(ids[i], { signal });
    }
  };
  await Promise.all(Array.from({ length: Math.min(concurrency, ids.length) }, worker));
  await writeFile('out.json', JSON.stringify(results, null, 2));
  return results;
}
```

### Event-loop ordering quiz

```js
console.log('A');
setTimeout(() => console.log('B'), 0);
Promise.resolve().then(() => console.log('C'));
queueMicrotask(() => console.log('D'));
console.log('E');
// A E C D B
```

## Anti-patterns

- ❌ `array.forEach(async x => …)` → ✅ `for…of` with `await`, or `Promise.all(array.map(…))`.
- ❌ `catch (e) {}` → ✅ handle, add context and rethrow, or log with the stack at the boundary.
- ❌ `throw 'failed'` → ✅ `throw new Error('failed', { cause })`.
- ❌ `count || 10` when 0 is valid → ✅ `count ?? 10`.
- ❌ `arr.sort()` on shared data (mutates, sorts numbers as strings) → ✅ `arr.toSorted((a, b) => a - b)`.
- ❌ `JSON.parse(JSON.stringify(obj))` for cloning → ✅ `structuredClone(obj)`.
- ❌ `new Promise(async (resolve) => …)` → ✅ just write an `async` function.
- ❌ Adding a dependency for `left-pad`-sized helpers → ✅ use the platform (`padStart`, `Intl`, `fetch`).

## Output format

When writing code: give complete ESM files with imports, the Node version assumed, and how to run/test them. When debugging: state the root cause in one sentence (e.g. "the promise inside forEach is never awaited"), then the fix, then how to verify it. When reviewing: order findings Correctness → Async/errors → Performance → Style, with the line and the corrected code.

## References

- MDN Web Docs (JavaScript reference and guides)
- Node.js documentation (event loop guide, ESM, test runner)
- ECMAScript specification (TC39 finished proposals)
- "You Don't Know JS Yet" by Kyle Simpson

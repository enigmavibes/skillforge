---
name: systematic-debugging
description: Find and fix bugs methodically — reproduce reliably, observe with logs and debuggers, bisect to narrow the cause, test one hypothesis at a time, fix the root cause and lock it in with a regression test. Use when something is broken, a test fails, an error or stack trace appears, behaviour differs between environments, or a bug "can't be reproduced".
license: MIT
metadata:
  title: Systematic Debugging
  topic: debugging
  tags: debugging, troubleshooting, root-cause, bisect, logging, stack-traces, regression
  version: 1.0.0
  author: enigmavibes
---

# Systematic Debugging

Debugging is a search problem: the bug lives somewhere between "the input" and "the wrong output", and every step should cut that space roughly in half. Guessing and randomly changing code is slow and often introduces new bugs. Follow the scientific loop — reproduce, observe, hypothesize, test, fix the cause, prevent recurrence — and write down what you learn as you go.

## When to use

- An error, exception, crash, wrong result or stack trace needs explaining.
- A test fails (locally, in CI, or only sometimes).
- "It works on my machine / in staging but not in production."
- Something broke after a deploy, dependency upgrade or merge.
- A bug report arrives that nobody can reproduce yet.

## When not to use

- The code is slow but correct → use `performance-optimization`.
- Races, deadlocks and ordering bugs need specific techniques → combine with `concurrency`.
- Designing how errors should be handled in the first place → use `error-handling`.
- Production outage coordination (comms, severity, postmortem) is incident response, not just debugging.

## Workflow

1. **Get the exact symptom.** Full error message, complete stack trace, inputs, environment, versions, timestamps, request IDs. "It doesn't work" is not a symptom.
2. **Reproduce reliably.** Find the smallest set of steps that triggers it every time. Turn it into an automated failing test or script as early as possible. If you can't reproduce, gather more data (logs, traces, core dumps) before touching code.
3. **Minimize the reproduction.** Remove inputs, config and code until removing anything else makes the bug vanish. The minimal case often reveals the cause on its own.
4. **Read the error carefully.** The first error in the log is usually the real one; later ones are fallout. Read the stack trace from the top frame in *your* code, not the framework frames.
5. **Narrow the search space.** Bisect in time (`git bisect` between a good and bad commit), in code (comment out / short-circuit halves), in data (half the input), in environment (diff configs and versions).
6. **Form one falsifiable hypothesis.** "The cache returns a stale user because the key ignores tenant ID." Predict what you'd observe if it's true, then check. Change one variable at a time.
7. **Fix the root cause, not the symptom.** Ask "why?" until you reach the decision that allowed the bug. A `null` check that hides a missing record is a symptom fix.
8. **Add a regression test** that fails before the fix and passes after. Run the full suite.
9. **Look for siblings.** Search the codebase for the same pattern (`grep`, semantic search) — bugs come in families.
10. **Record it.** Commit message or issue comment: symptom, cause, fix, how it was found.

## Best practices

### Observation

- **Use a debugger before adding prints** for local bugs: breakpoints, conditional breakpoints, watch expressions, step into. Tools: VS Code/JetBrains debuggers, `pdb`/`breakpoint()` (Python), `node --inspect` + Chrome DevTools, `dlv` (Go), `gdb`/`lldb` (C, C++, Rust), browser DevTools for front-end.
- **Log with context, not just markers.** `log.debug("pricing", {orderId, subtotal, discount})` beats `print("here")`. Remove temporary logs before committing.
- **Check assumptions explicitly.** Assert what you "know" is true (types, non-null, sorted, size). The bug is usually in the assumption you didn't check.
- **Inspect the boundaries.** Most bugs sit at I/O edges: what was actually sent over the wire (`curl -v`, browser Network tab, `tcpdump`/Wireshark), what the DB actually received (query logs, `EXPLAIN`), what file was actually read.
- **Use distributed tracing and request IDs** in services; follow one failing request across hops.

### Narrowing down

- **`git bisect` for regressions.** `git bisect start; git bisect bad; git bisect good v1.4.0; git bisect run ./repro.sh` finds the guilty commit in log₂(n) steps — 1,000 commits in ~10 runs.
- **Diff working vs broken environments:** versions (`pip freeze`, `npm ls`, `go version`), env vars, config, feature flags, OS, locale, time zone, data.
- **Delta-debug inputs.** Halve the failing input repeatedly until you have the minimal trigger.
- **Rubber-duck it.** Explain the code line by line to someone (or in writing). Explaining forces you to see the gap between what you think and what the code says.

### Hypotheses and fixes

- **One change at a time.** Changing three things and seeing the bug vanish teaches you nothing and may hide a second bug.
- **Keep a debug log.** Hypothesis → experiment → result. It prevents circling and makes handover possible.
- **Time-box rabbit holes.** After ~30–60 minutes without new information, step back: re-read the symptom, widen observation, or ask someone.
- **Don't trust "can't happen".** If logs show it happened, it can happen.

### Classic causes to check early

- Off-by-one, inclusive vs exclusive ranges, empty collections.
- `null`/`undefined`/`None` propagation, default values, falsy `0` or `""`.
- Time: time zones, DST, UTC vs local, clock skew, second vs millisecond epochs.
- Encoding: UTF-8 vs Latin-1, BOM, normalization, line endings (`\r\n`).
- Floating point equality and rounding with money (use integers/decimals).
- Caches (browser, CDN, ORM, memoization, build cache) serving stale data.
- Mutation of shared objects; aliasing; async code not awaited.
- Config/env differences; wrong dependency version resolved.

## Checklist

- [ ] Exact symptom captured (message, trace, inputs, versions, IDs).
- [ ] Reliable reproduction, ideally an automated failing test.
- [ ] Reproduction minimized.
- [ ] Search space narrowed (bisect in commits, code, data or environment).
- [ ] Root cause identified and explained — not just a symptom suppressed.
- [ ] Regression test fails before the fix and passes after.
- [ ] Similar code paths checked for the same bug.
- [ ] Temporary logs/debug code removed; cause documented in commit or issue.

## Examples

### Worked example: intermittent wrong totals

Symptom: ~2% of invoices show a total off by one cent. Reproduction: replay last week's 5,000 orders through `calculateTotal` in a script → 97 mismatches, deterministic. Minimization: mismatches only when an order has ≥ 3 lines with 10% discount. Hypothesis: per-line rounding vs rounding the sum. Prediction: rounding once at the end eliminates mismatches. Experiment confirms. Root cause: prices stored as floats and rounded per line. Fix: integer cents and a single rounding step; regression test with the 3-line discounted order; grep finds the same pattern in `refunds.ts`, fixed too.

### git bisect with an automated check

```bash
git bisect start
git bisect bad HEAD
git bisect good v2.3.0
git bisect run sh -c 'npm ci --silent && npx vitest run tests/totals.test.ts'
# → "a1b2c3d is the first bad commit"
git bisect reset
```

### Before / after fix

```python
# Symptom fix (hides the problem)
user = cache.get(user_id) or db.get_user(user_id)

# Root-cause fix: the cache key ignored the tenant, so tenants collided
user = cache.get(f"user:{tenant_id}:{user_id}") or db.get_user(tenant_id, user_id)
```

## Anti-patterns

- ❌ Changing code randomly until the error disappears → ✅ one hypothesis, one experiment, one change.
- ❌ Wrapping the failing line in `try/except: pass` → ✅ find why it throws.
- ❌ Fixing without a reproduction → ✅ reproduce first, or you can't know it's fixed.
- ❌ Reading only the last error line → ✅ read the first error and the full trace.
- ❌ "Works on my machine, closing" → ✅ diff environments systematically.
- ❌ Fix merged without a test → ✅ regression test that fails without the fix.

## Output format

When helping debug: (1) restate the symptom precisely, (2) list the top 2–4 hypotheses ranked by likelihood with the evidence for each, (3) give the next concrete diagnostic step (command, breakpoint, log line) for the most likely one, and only then (4) propose a fix with the root cause explained and a regression test. If information is missing, ask for the specific artifact needed (full trace, versions, minimal repro).

## References

- David J. Agans, "Debugging: The 9 Indispensable Rules"
- Andreas Zeller, "Why Programs Fail" (delta debugging)
- Git documentation: `git bisect`
- Brendan Gregg, USE method (for system-level symptoms)

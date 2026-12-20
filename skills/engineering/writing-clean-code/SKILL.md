---
name: writing-clean-code
description: Write and rewrite code so it is easy to read, change and delete — intention-revealing names, small focused functions, one level of abstraction, honest comments and no dead code. Use when writing new code, cleaning up a messy function, naming things, or when asked to make code more readable or maintainable.
license: MIT
metadata:
  title: Writing Clean Code
  topic: clean-code
  tags: clean-code, readability, naming, functions, maintainability, craftsmanship
  version: 1.0.0
  author: enigmavibes
---

# Writing Clean Code

Clean code is code the next reader understands on the first pass and can change without fear. The goal is not elegance or cleverness: it is lowering the cost of the next change. Every rule below is justified by that one metric — how long it takes a competent stranger to read, trust and safely modify the code.

## When to use

- Writing a new module, function or class and wanting it to stay maintainable.
- A function has grown long, deeply nested or hard to name.
- Choosing names for variables, functions, types, files or modules.
- The user asks to "clean up", "make readable", "simplify" or "tidy" code.
- Preparing code for review or open-sourcing.

## When not to use

- Restructuring existing behaviour-critical code without tests → use `safe-refactoring` first.
- Reviewing someone else's pull request as a whole → use `code-review`.
- Making code faster at the expense of clarity → use `performance-optimization`.
- Designing service boundaries or architecture → use `system-design`.

## Workflow

1. **Understand what the code must do.** State its responsibility in one sentence without "and". If you can't, it does too much.
2. **Name the concepts first.** Write down the domain nouns and verbs (Invoice, settle, overdue). Reuse the vocabulary of the business and the codebase; never invent synonyms.
3. **Sketch the top-level function as a story.** Write it as a sequence of calls at one level of abstraction (`validate → price → persist → notify`), then implement each step.
4. **Keep each function small and flat.** Aim for under ~20 lines, nesting depth ≤ 2, ≤ 3 parameters. Extract when you exceed them, not before.
5. **Make illegal states unrepresentable.** Prefer types, enums and value objects over booleans, magic strings and loose dictionaries.
6. **Handle errors at the right level.** Guard clauses at the top; exceptions or result types for failure, never sentinel values like `-1` or `null` meaning "error" (see `error-handling`).
7. **Delete what isn't needed.** Dead code, commented-out blocks, unused parameters, speculative hooks. Version control remembers.
8. **Re-read it as a stranger.** Read top-down once. Any line where you pause is a naming or structure problem — fix it, then run tests and the linter/formatter.

## Best practices

### Naming

- **Name by intent, not by type or implementation.** `activeUsers`, not `userList` or `arr2`. The name should answer "why does this exist?".
- **Scale name length with scope.** `i` is fine in a 3-line loop; a module-level constant needs a full descriptive name.
- **Functions are verbs, values are nouns, booleans are predicates.** `sendReminder()`, `reminder`, `isOverdue`/`hasAccess`/`canRetry`.
- **Avoid noise words.** `data`, `info`, `manager`, `helper`, `util`, `handle`, `process` carry no meaning. `UserManager` usually hides 3 responsibilities.
- **Put units in names when the type doesn't.** `timeoutMs`, `priceCents`, `distanceKm` prevent whole classes of bugs.
- **One word per concept, consistently.** Don't mix `fetch`, `get`, `retrieve` and `load` for the same operation across a codebase.

### Functions

- **Do one thing at one level of abstraction.** Don't mix `parseHeaders()` calls with raw byte-twiddling in the same body.
- **Prefer guard clauses to nested `if`/`else`.** Return early for invalid input; keep the happy path unindented.
- **Limit parameters to 3.** Beyond that, group them into an object with a name (`DateRange`, `RetryPolicy`). Boolean flags as parameters (`render(true)`) signal two functions — split them.
- **Separate commands from queries.** A function either changes state or returns information, not both. `getUser()` must never write.
- **Make side effects visible.** If a function writes to disk, mutates input or calls the network, its name says so (`saveDraft`, `appendTo`).
- **Return early, return one type.** Don't return `string | false | undefined` from one function.

### Abstraction and structure

- **Duplicate twice, abstract on the third.** Premature abstraction (the wrong DRY) costs more than duplication. Abstract when the cases genuinely share a reason to change.
- **Keep related things close.** Group by feature (`billing/`) rather than by technical layer (`controllers/`, `services/`) once the project has more than a handful of files.
- **Depend on narrow interfaces.** Pass the 2 fields a function needs, not the whole `User` object, unless the function is genuinely about users.
- **Prefer composition and plain functions over deep inheritance.** More than 2 levels of inheritance is a smell.
- **Keep pure logic separate from I/O.** A pure core (calculations, decisions) wrapped by a thin imperative shell makes testing trivial.

### Comments

- **Comment the why, never the what.** `// Retry once: the payment API returns 502 during deploys (INC-4821)` is valuable; `// increment i` is noise.
- **Replace explanatory comments with names.** If a comment explains a block, extract the block into a function named after the comment.
- **Keep TODOs actionable.** `TODO(owner, #issue): …` or delete it. Untracked TODOs rot.
- **Never leave commented-out code.** It's ambiguous (is it needed?) and version control already stores it.
- **Document public APIs.** Docstrings for exported functions: purpose, parameters, return value, errors raised, one example if non-obvious.

### Formatting and consistency

- **Automate style.** Use the ecosystem formatter (Prettier, Black/Ruff, gofmt, rustfmt) and a linter in CI. Never debate formatting in review.
- **Follow the existing codebase conventions** even when you'd choose differently; consistency beats local preference.
- **Keep files cohesive.** A file over ~400 lines or with several unrelated exports is usually several modules.

## Checklist

- [ ] Each function's purpose can be stated in one sentence without "and".
- [ ] Names reveal intent, use domain vocabulary and include units where relevant.
- [ ] No function over ~20–30 lines or nesting deeper than 2 without a strong reason.
- [ ] No boolean flag parameters; ≤ 3 parameters or a named parameter object.
- [ ] No magic numbers/strings — named constants or enums.
- [ ] Comments explain why; no commented-out code; TODOs are tracked.
- [ ] No dead code, unused imports or unused parameters (linter clean).
- [ ] Formatter and linter pass; existing conventions respected.
- [ ] Tests still pass and cover the behaviour you touched.

## Examples

### Before

```python
def proc(d, f=False):
    r = []
    for x in d:
        if x["s"] == 1:
            if x["exp"] < time.time():
                if f:
                    send(x["e"], "Your plan expired")
                r.append(x)
    return r
```

### After

```python
ACTIVE = 1

def find_expired_subscriptions(subscriptions, now):
    return [s for s in subscriptions if s["status"] == ACTIVE and s["expires_at"] < now]

def notify_expired(subscriptions):
    for sub in subscriptions:
        send_email(sub["email"], "Your plan expired")

expired = find_expired_subscriptions(subscriptions, now=time.time())
notify_expired(expired)
```

Changes: intent-revealing names, the boolean flag split into two functions (query vs command), the magic `1` named, `now` injected so the query is pure and testable.

### Guard clauses instead of nesting

```ts
// Before
function shippingCost(order: Order): number {
  if (order) {
    if (order.items.length > 0) {
      if (!order.isPickup) { return order.total > 50 ? 0 : 4.99; }
      else { return 0; }
    } else { throw new Error("empty order"); }
  } else { throw new Error("no order"); }
}

// After
const FREE_SHIPPING_THRESHOLD = 50;
const FLAT_SHIPPING_FEE = 4.99;

function shippingCost(order: Order): number {
  if (order.items.length === 0) throw new EmptyOrderError(order.id);
  if (order.isPickup) return 0;
  return order.total > FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
}
```

## Anti-patterns

- ❌ `data`, `temp`, `obj`, `handleStuff()` → ✅ names from the domain: `pendingRefunds`, `approveRefund()`.
- ❌ One 300-line function with section comments → ✅ a short orchestrating function calling well-named steps.
- ❌ `doThing(user, true, false, null)` → ✅ separate functions or a named options object.
- ❌ Abstracting after the first duplicate into a configurable "generic" helper → ✅ wait for the third case, then extract what truly varies.
- ❌ Clever one-liners chaining 6 operations → ✅ intermediate variables with names that explain each step.
- ❌ Catch-all `try { … } catch {}` to "keep it clean" → ✅ handle specific errors or let them propagate.
- ❌ Commented-out code "just in case" → ✅ delete it; `git log -S` will find it.

## Output format

When writing code: deliver the code, then 3–5 bullets explaining naming and structural decisions. When cleaning up code: show the rewritten version, then a short list of changes grouped by category (naming, structure, comments, dead code), and state explicitly that behaviour is unchanged — or flag any line where it might not be. Keep the user's language, framework and conventions.

## References

- Robert C. Martin, "Clean Code"
- John Ousterhout, "A Philosophy of Software Design" (deep modules, complexity)
- Kent Beck, "Tidy First?"
- Martin Fowler, "Refactoring" (code smells catalogue)

---
name: safe-refactoring
description: Restructure existing code without changing its behaviour — pin behaviour with characterization tests, move in small reversible steps, apply named refactorings from the catalog, and replace legacy systems gradually with the strangler fig pattern. Use when cleaning up legacy code, paying down tech debt, preparing code for a new feature, or modernizing a system without a rewrite.
license: MIT
metadata:
  title: Safe Refactoring
  topic: refactoring
  tags: refactoring, legacy-code, tech-debt, characterization-tests, strangler-fig, code-smells
  version: 1.0.0
  author: enigmavibes
---

# Safe Refactoring

Refactoring means changing the structure of code while keeping its observable behaviour identical. Done safely it is boring: tests pin behaviour, every step is tiny and committed, and the system is never broken for more than a few minutes. The opposite — the "big rewrite" — is the most reliable way to lose months and reintroduce old bugs. Separate refactoring from behaviour change, always.

## When to use

- Code must change but is hard to understand, test or extend.
- Preparing the ground before adding a feature ("make the change easy, then make the easy change").
- Working with legacy code that has few or no tests.
- Paying down a known piece of technical debt.
- Migrating a module, framework or service incrementally instead of rewriting it.

## When not to use

- Writing new code cleanly from scratch → use `writing-clean-code`.
- Fixing a bug (behaviour change) → use `systematic-debugging`; refactor in a separate commit before or after.
- Optimizing speed → use `performance-optimization` (it may change structure, but the goal and verification differ).
- Deciding a new target architecture → use `system-design` first.

## Workflow

1. **Define the goal and stop condition.** "Extract pricing so we can add a second currency" — not "clean up the billing module". Time-box it.
2. **Get a safety net.** Run existing tests. If coverage of the area is weak, write characterization tests that capture current behaviour (including odd behaviour) before touching anything.
3. **Find the seams.** Places where you can change behaviour without editing in place: function parameters, interfaces, constructor injection, module boundaries.
4. **Take the smallest step.** Apply one named refactoring (rename, extract function, move, inline…). Prefer IDE automated refactorings — they're behaviour-preserving by construction.
5. **Run tests after every step** and commit when green (`refactor: extract PriceCalculator`). If red, revert the step rather than debugging a pile of changes.
6. **Keep behaviour changes out.** Note bugs you find; fix them in separate commits with their own tests.
7. **Ship continuously.** Merge refactoring PRs small and often; long refactoring branches rot.
8. **Stop at the goal.** Make the planned feature change once the structure allows it.

## Best practices

### Safety net

- **Write characterization tests for legacy code.** Call the code with representative inputs, assert whatever it currently returns — even if it looks wrong — and label suspicious results with a comment. You are pinning behaviour, not judging it.
- **Use approval/snapshot testing for large outputs** (ApprovalTests, Jest snapshots, `syrupy`): record the output of a report or HTML page once, diff on every run.
- **Golden master for untestable code:** feed thousands of recorded or generated inputs through old code, store outputs, compare after each step.
- **Check coverage of the lines you will touch,** not the whole project. Aim for every branch you modify to be executed by a test.
- **Lean on the compiler and types.** In typed languages, a rename or signature change surfaces every caller; in dynamic languages, add type hints/JSDoc first.

### Small reversible steps

- **Each step should take minutes and keep tests green.** If you've been red for more than ~10 minutes, revert and take a smaller step.
- **Commit every green step.** Cheap rollback points make it safe to experiment.
- **Use parallel change (expand–contract) for interfaces:** add the new API, migrate callers one by one, then remove the old one. Every intermediate state works and can be deployed.
- **Use branch by abstraction for big internal swaps:** introduce an interface in front of the old implementation, build the new implementation behind it, switch via a flag, delete the old one.
- **Hide unfinished work behind feature flags,** not long-lived branches.

### Catalog of go-to refactorings

- **Rename** (variable, function, class, file) — the highest value-to-risk ratio.
- **Extract function / method** — name a block of code by its intent; kill explanatory comments.
- **Inline function / variable** — remove indirection that no longer earns its place.
- **Extract variable** — name a complex expression.
- **Introduce parameter object** — group parameters that travel together (`start, end` → `DateRange`).
- **Replace conditional with polymorphism** or a lookup table — when the same `switch` on type appears in several places.
- **Replace magic number with named constant.**
- **Move function / field** — put behaviour next to the data it uses most (fix feature envy).
- **Split phase** — separate parsing from processing, or calculation from formatting.
- **Encapsulate variable / collection** — route access through functions before changing representation.
- **Remove dead code** — confirm with search, coverage and production logs/metrics first.

### Smells that justify refactoring

- Long function (> ~30 lines), long parameter list (> 3), deep nesting (> 2).
- Duplicated logic changing together (shotgun surgery) or one class changed for many reasons (divergent change).
- Feature envy, data clumps, primitive obsession (strings for money, IDs, emails).
- Hot spots: files with both high complexity and high churn (`git log --format= --name-only | sort | uniq -c | sort -rn | head`). Refactor where change actually happens.

### Legacy systems: strangler fig

- **Never stop-the-world rewrite.** Put a routing layer (proxy, API gateway, facade, or module boundary) in front of the legacy system.
- **Route one capability at a time** to the new implementation; the rest still flows to legacy.
- **Run both in shadow mode** for risky paths: send traffic to both, compare results, serve the legacy answer until diffs are near zero.
- **Migrate data with dual writes or change data capture,** and plan the backfill and the cut-over.
- **Delete legacy pieces as they become unused.** Track remaining routes as a visible burn-down.

## Checklist

- [ ] Goal and stop condition defined; time-boxed.
- [ ] Tests (or characterization/golden-master tests) cover the code to be changed.
- [ ] Each step is one named refactoring, done with IDE tooling where possible.
- [ ] Tests run and a commit made after every green step.
- [ ] No behaviour changes mixed in; found bugs logged separately.
- [ ] Interfaces changed with expand–contract; every intermediate state deployable.
- [ ] Refactoring merged in small PRs, not a long-lived branch.
- [ ] Dead code confirmed unused before deletion.

## Examples

### Characterization test for legacy pricing

```python
# Pin current behaviour before refactoring — including the odd case.
@pytest.mark.parametrize("qty,customer,expected", [
    (1, "regular", 1000),
    (10, "regular", 9000),
    (10, "vip", 8000),
    (0, "regular", 0),
    (-1, "regular", -1000),  # suspicious: negative qty accepted. Logged as BUG-311, not fixed here.
])
def test_legacy_price_characterization(qty, customer, expected):
    assert legacy_price(qty, customer) == expected
```

### Step-by-step extraction (each line = one commit, tests green)

```text
refactor: rename calc() to price_order()
refactor: extract discount_rate(customer, qty) from price_order
refactor: introduce Money value object for unit price
refactor: move discount_rate to DiscountPolicy
refactor: replace customer-type switch with policy lookup table
feat: add EUR pricing via DiscountPolicy  ← the actual goal, now easy
```

### Expand–contract on a function signature

```ts
// 1. Expand: new signature alongside old
export function createUser(input: NewUserInput): User { /* new */ }
/** @deprecated use createUser(input) */
export function createUserLegacy(name: string, email: string) { return createUser({ name, email }); }
// 2. Migrate callers one PR at a time.  3. Contract: delete createUserLegacy.
```

## Anti-patterns

- ❌ The big-bang rewrite → ✅ strangler fig, one capability at a time.
- ❌ Refactoring without tests "because it's simple" → ✅ characterization tests first.
- ❌ "Refactor + fix + feature" in one 1,500-line PR → ✅ separate commits and PRs per intent.
- ❌ Hours in a red state → ✅ revert and take a smaller step.
- ❌ Fixing "wrong" legacy behaviour while refactoring → ✅ pin it, log it, change it deliberately later.
- ❌ Refactoring cold code nobody touches → ✅ prioritize high-churn, high-complexity hot spots.

## Output format

Present a refactoring as: (1) goal and risks, (2) safety net to add (with test code), (3) a numbered sequence of small steps, each named after a catalog refactoring and each ending "tests green → commit", (4) the final code. Flag explicitly any step that could change behaviour and how to verify it.

## References

- Martin Fowler, "Refactoring: Improving the Design of Existing Code" (2nd ed.) and refactoring.com catalog
- Michael Feathers, "Working Effectively with Legacy Code"
- Martin Fowler, "StranglerFigApplication" and "BranchByAbstraction"
- Adam Tornhill, "Your Code as a Crime Scene" (hot-spot analysis)

---
name: writing-good-tests
description: Write fast, reliable tests that check behaviour rather than implementation — the right mix of unit, integration and end-to-end tests, Arrange-Act-Assert structure, sane fixtures and mocks, flaky-test fixes and a tight TDD loop. Use when writing or reviewing tests, choosing what to test, fixing flaky tests, or setting up a testing strategy.
license: MIT
metadata:
  title: Writing Good Tests
  topic: testing
  tags: testing, unit-tests, tdd, mocking, integration-tests, flaky-tests, quality
  version: 1.0.0
  author: enigmavibes
---

# Writing Good Tests

A test suite is valuable only if it catches real regressions, runs fast enough to be run constantly, and fails for reasons you can trust. Tests should describe behaviour in the language of the problem, survive refactoring, and point straight at the cause when they fail. Optimize for confidence per second of runtime, not for coverage percentage.

## When to use

- Writing tests for new or existing code, in any language or framework.
- Deciding what to test and at which level (unit, integration, end-to-end).
- Reviewing tests in a pull request.
- A test suite is slow, brittle, or flaky.
- Practising test-driven development (TDD).

## When not to use

- Pinning down legacy behaviour before restructuring → start with `safe-refactoring` (characterization tests), then return here.
- Investigating a specific failing behaviour → use `systematic-debugging`.
- Testing thread-safety and races specifically → see `concurrency`.
- Load and performance testing → use `performance-optimization`.

## Workflow

1. **List behaviours, not methods.** Write the cases as sentences: "rejects an expired coupon", "applies the larger of two discounts". Include edge cases: empty, zero, one, many, boundaries, invalid input, failure of dependencies.
2. **Choose the lowest level that gives real confidence.** Pure logic → unit test. Code talking to a DB, queue or HTTP API → integration test against the real thing (container) or a faithful fake. Critical user journeys → a few end-to-end tests.
3. **Write each test as Arrange–Act–Assert.** One behaviour per test, one act, assertions focused on the outcome.
4. **Name tests as specifications.** `test_rejects_coupon_after_expiry_date` or `it("rejects a coupon after its expiry date")`.
5. **See it fail first.** A test that has never failed might not test anything. Break the code or write the test before the code.
6. **Keep the suite fast and deterministic.** Control time, randomness, network and ordering.
7. **Run in CI on every push** and keep the main branch green; quarantine and fix flaky tests within days, not months.

## Best practices

### Test shape and balance

- **Follow the pyramid (or trophy) by cost.** Many fast unit tests, a solid layer of integration tests, a handful (5–20) of E2E smoke journeys. Inverting it gives a slow, flaky suite.
- **Unit test pure logic exhaustively.** Calculations, parsers, validators, state machines: cheap to test, high bug density.
- **Integration-test the edges for real.** Use Testcontainers or docker-compose for Postgres, Redis, Kafka rather than mocking the SQL; ORM and query bugs only show against a real engine.
- **Budget runtime.** Unit suite under ~10 s locally, full CI suite under ~10 min. Parallelize (`pytest -n auto`, `vitest --pool threads`, `go test -p`).

### Behaviour over implementation

- **Test through the public interface.** Don't test private methods; if they need direct testing, they want to be their own unit.
- **Assert on outcomes, not on calls.** Prefer "the order is marked paid" over "`repository.save` was called with…". Interaction assertions break on every refactor.
- **A refactor that keeps behaviour should not break tests.** If it does, the tests are coupled to implementation.
- **Use property-based tests for invariants** (Hypothesis, fast-check, proptest): "decode(encode(x)) == x", "sort is idempotent and ordered".

### Arrange–Act–Assert and readability

- **One act per test.** Multiple acts mean multiple behaviours — split them.
- **Keep the arrange section visible.** Use builders/factories with sensible defaults and override only what matters: `make_order(total=0)` makes the relevant detail obvious.
- **Avoid logic in tests.** No loops or conditionals computing expected values; hard-code expected results so the test isn't a copy of the implementation.
- **Make failure messages useful.** Use rich assertion libraries; compare whole objects so diffs show what differs.
- **Duplicate for clarity.** Tests may repeat themselves (DAMP > DRY); hiding setup behind 4 levels of helpers makes failures unreadable.

### Fixtures and test data

- **Each test creates what it needs.** Shared mutable fixtures cause order-dependent tests.
- **Isolate the database per test:** wrap in a transaction rolled back after, or truncate tables, or use a schema per worker.
- **Use factories, not giant JSON fixtures.** `factory_boy`, `fishery`, test data builders keep data intention-revealing.
- **Never depend on production data or shared staging state.**

### Mocking rules

- **Mock at architectural boundaries you don't own:** payment gateways, email, third-party APIs, the clock, randomness. Don't mock your own domain objects.
- **Prefer fakes to mocks** for complex collaborators (in-memory repository, fake clock) — they behave, mocks only record.
- **Don't mock what you don't own directly;** wrap the third-party SDK in a thin adapter and fake the adapter. Verify the adapter with a few contract or integration tests.
- **Stub HTTP at the network layer** (MSW, WireMock, `responses`, `nock`) rather than patching internal functions.
- **More than ~3 mocks in one test** means the unit has too many dependencies — a design signal.

### Flaky tests

- **Common causes:** real time and `sleep`, unordered collections, shared state between tests, test order dependence, real network, race conditions, animation/timing in UI tests, time zones.
- **Fixes:** inject a clock; wait for conditions not durations (`await expect(locator).toBeVisible()` instead of `sleep(2)`); seed randomness and print the seed; run tests in random order (`pytest-randomly`) to surface dependencies.
- **Quarantine, track, fix.** Move a flaky test to a quarantined job with an issue and owner; never silently add retries to the whole suite.

### TDD loop

- **Red → Green → Refactor in minutes, not hours.** Write the smallest failing test, make it pass with the simplest code, then clean up with tests green.
- **Start from the outside when designing an API** (a test of how you want to call it), then drive internals.
- **Use TDD where it pays most:** logic with clear rules, bug fixes (write the failing regression test first), and APIs.

### Coverage

- **Use coverage to find untested code, not as a goal.** 70–90% line coverage is typical for healthy projects; 100% invites useless tests.
- **Check branch coverage on critical modules** and consider mutation testing (Stryker, mutmut, PIT) to check that tests actually assert.

## Checklist

- [ ] Tests describe behaviours, named as specifications.
- [ ] Each test follows Arrange–Act–Assert with a single act.
- [ ] Assertions target outcomes, not internal calls.
- [ ] Edge cases and failure paths are covered.
- [ ] Mocks only at boundaries; fakes preferred for complex collaborators.
- [ ] No real time, network, randomness or shared state without control.
- [ ] Each test has been seen failing.
- [ ] Suite runs fast and in random order without failures.

## Examples

### Before (implementation-coupled, unclear)

```python
def test_checkout():
    repo = Mock(); mailer = Mock()
    svc = CheckoutService(repo, mailer)
    svc.checkout(Cart([Item("A", 1000), Item("B", 500)]), "SAVE10")
    repo.save.assert_called_once()
    assert repo.save.call_args[0][0].total == 1350
    mailer.send.assert_called()
```

### After (behaviour-focused, fakes, AAA)

```python
def test_applies_ten_percent_coupon_to_cart_total():
    # Arrange
    orders = InMemoryOrders()
    checkout = CheckoutService(orders, FakeMailer())
    cart = make_cart(prices_cents=[1000, 500])

    # Act
    order = checkout.checkout(cart, coupon="SAVE10")

    # Assert
    assert order.total_cents == 1350
    assert orders.get(order.id).status == "paid"

def test_rejects_expired_coupon():
    checkout = CheckoutService(InMemoryOrders(), FakeMailer(), clock=FixedClock("2026-03-01"))
    with pytest.raises(CouponExpired):
        checkout.checkout(make_cart(), coupon=make_coupon(expires="2026-02-28"))
```

### Fixing a flaky UI wait

```ts
// ❌ flaky
await page.click("#save"); await page.waitForTimeout(2000);
expect(await page.textContent(".toast")).toBe("Saved");
// ✅ waits for the condition
await page.getByRole("button", { name: "Save" }).click();
await expect(page.getByRole("status")).toHaveText("Saved");
```

## Anti-patterns

- ❌ Testing getters, setters and framework code → ✅ test behaviour with logic in it.
- ❌ `assert result is not None` as the only check → ✅ assert the exact expected value.
- ❌ `sleep()` in tests → ✅ fake clock or wait-for-condition.
- ❌ Global retries to hide flakiness → ✅ quarantine and fix the cause.
- ❌ Mocking the database to test a repository → ✅ real database in a container.
- ❌ Chasing 100% coverage → ✅ meaningful coverage of risky code plus mutation testing.

## Output format

When writing tests: list the behaviours covered (and notable ones deliberately skipped), then give complete, runnable test code in the project's framework with imports and any fixtures/factories needed, then a command to run them. When reviewing tests: findings ordered by impact (false confidence → flakiness → coupling → readability), each with a corrected version.

## References

- Kent Beck, "Test-Driven Development: By Example"
- Vladimir Khorikov, "Unit Testing Principles, Practices, and Patterns"
- Google, "Software Engineering at Google" (testing chapters)
- Martin Fowler, "Mocks Aren't Stubs" and "The Practical Test Pyramid"

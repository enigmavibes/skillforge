---
name: error-handling
description: Design robust error handling — decide when to fail fast versus degrade gracefully, model errors with clear types, wrap them with context, retry only transient failures with backoff and jitter, put timeouts on every call, show helpful user-facing messages and log errors usefully. Use when writing or reviewing error handling, exceptions, retries, timeouts, API error responses or resilience logic.
license: MIT
metadata:
  title: Error Handling
  topic: error-handling
  tags: error-handling, exceptions, retries, timeouts, resilience, logging, reliability
  version: 1.0.0
  author: enigmavibes
---

# Error Handling

Errors are part of the normal behaviour of any system that touches disks, networks, users or time. Good error handling makes failures loud during development, contained in production, diagnosable from logs, and understandable to users. The core decisions are: which failures are expected versus bugs, where each error is handled, what context it carries, and whether retrying could make things worse.

## When to use

- Writing code that calls networks, databases, files, queues or third-party APIs.
- Designing exceptions, error types, result types or API error responses.
- Adding retries, timeouts, circuit breakers or fallbacks.
- Reviewing code with empty catch blocks, swallowed errors or vague messages.
- Writing error messages for end users or for logs.

## When not to use

- Finding the cause of a specific failure → use `systematic-debugging`.
- Race-condition and duplicate-processing concerns → use `concurrency`.
- System-wide failure modes and redundancy design → use `system-design`.

## Workflow

1. **Classify each failure:**
   - *Programmer errors* (bugs: null dereference, broken invariant) → fail fast, crash the request/task, alert.
   - *Expected domain errors* (validation failed, insufficient funds, not found) → model explicitly and return to the caller.
   - *Transient infrastructure errors* (timeout, 503, connection reset, deadlock) → retry with backoff, then degrade or fail.
   - *Permanent infrastructure errors* (401, 404 on config, disk full) → fail with a clear message; do not retry.
2. **Decide where each error is handled.** Handle at the level that can do something meaningful (retry, fallback, user message); otherwise add context and propagate.
3. **Validate at the boundaries.** Parse and validate input on entry (schema validation), so the core can assume valid data.
4. **Add timeouts to every external call** and a total deadline per request.
5. **Add retries only for idempotent operations and transient errors**, with exponential backoff, jitter and a cap.
6. **Translate errors at boundaries:** internal exceptions → HTTP status/problem details or user messages; never leak stack traces.
7. **Log once, with context,** at the point where the error is handled — not at every layer.
8. **Test the failure paths:** inject timeouts, 500s, malformed responses and verify behaviour.

## Best practices

### Fail fast vs degrade gracefully

- **Fail fast on bugs and bad configuration.** Validate config at startup and refuse to start if required settings are missing — a crash at boot beats a corrupt state at 3 a.m.
- **Degrade gracefully on non-critical dependencies.** Recommendations down → show the page without them; feature-flag service down → use defaults. Decide in advance which dependencies are critical.
- **Never degrade silently on correctness-critical paths** (payments, permissions, data writes). Fail closed: on an authorization check error, deny.

### Modeling errors

- **Use specific error types** carrying structured fields: `PaymentDeclined(reason="insufficient_funds", order_id=…)`, not `Exception("error")`.
- **Separate expected outcomes from exceptions** where the language favours it: `Result<T, E>` in Rust, `(value, error)` in Go, discriminated unions or `neverthrow` in TypeScript, sealed classes in Kotlin. Exceptions for exceptional, explicit results for expected failures.
- **Keep a small hierarchy:** a base `AppError` with categories (`ValidationError`, `NotFoundError`, `ConflictError`, `UnavailableError`) that map cleanly to HTTP/gRPC codes.
- **Make error codes stable and machine-readable** (`"code": "coupon_expired"`) so clients don't parse messages.

### Context and wrapping

- **Wrap, don't replace:** add what you were doing and keep the cause. Go: `fmt.Errorf("load invoice %s: %w", id, err)`; Python: `raise InvoiceLoadError(id) from err`; JS: `new Error("load invoice", { cause: err })`; Rust: `anyhow::Context` / `thiserror`.
- **Include identifiers, not secrets:** IDs, operation, attempt number — never passwords, tokens or full card numbers.
- **Preserve the stack trace;** never `throw new Error(err.message)`.

### Retries, backoff, timeouts

- **Retry only transient, idempotent operations:** timeouts, 429, 502/503/504, connection resets, serialization failures. Never retry 400/401/403/404/422.
- **Use exponential backoff with full jitter and a cap:** delay = random(0, min(cap, base × 2^attempt)), e.g. base 100 ms, cap 10 s, max 3–5 attempts. Honour `Retry-After` headers.
- **Retry at one layer only.** Retries at client, SDK, gateway and service multiply: 3 × 3 × 3 = 27 attempts per user request during an outage.
- **Set timeouts everywhere:** connect (~1–3 s) and request timeouts on every HTTP/DB/cache call; a total budget per incoming request; propagate the deadline downstream.
- **Use circuit breakers for unhealthy dependencies** (open after e.g. 50% failures over 20 calls; half-open probe after 30 s) to fail fast and let them recover.
- **Use idempotency keys** for retried writes so a retry can't charge twice.

### User-facing errors

- **Say what happened, why (if known), and what to do next,** in plain language: "We couldn't save your changes because the connection dropped. Your draft is kept — try again."
- **Never blame the user or show internals** (stack traces, SQL, exception class names).
- **Show a correlation/request ID** users can quote to support.
- **For APIs, use RFC 9457 Problem Details** (`type`, `title`, `status`, `detail`, `instance`) plus field-level validation errors, with correct status codes.
- **Validate early and show all field errors at once,** next to the fields.

### Logging and observability

- **Log each error once,** where it is handled, with structured fields (error type, message, cause chain, request ID, user/tenant ID, operation).
- **Use levels meaningfully:** `ERROR` = needs human attention; `WARN` = degraded but handled; expected domain errors (validation, not found) are usually `INFO` or metrics, not `ERROR`.
- **Track error rates as metrics** and alert on SLO burn, not on individual errors.
- **Report unhandled exceptions** to an error tracker (Sentry, Rollbar, Bugsnag, OpenTelemetry) with release and environment tags.

### Resource safety

- **Always release resources on error:** `try/finally`, `with`, `using`, `defer`, RAII.
- **Make operations atomic or compensating:** use transactions; on partial failure, roll back or run compensating actions.

## Checklist

- [ ] Failures classified: bug, expected domain error, transient, permanent.
- [ ] No empty catch blocks or swallowed errors.
- [ ] Specific error types with stable codes and structured context.
- [ ] Errors wrapped with context, original cause and stack preserved.
- [ ] Timeouts on every external call; total request deadline.
- [ ] Retries only for transient idempotent operations, with backoff, jitter, cap, at one layer.
- [ ] User messages are clear and actionable; no internals leaked; request ID shown.
- [ ] Each error logged once with context; resources released in all paths.

## Examples

### Before

```python
def get_rate(currency):
    try:
        r = requests.get(f"{API}/rates/{currency}")
        return r.json()["rate"]
    except Exception as e:
        print(e)
        return 0
```

Problems: no timeout, catches everything including bugs, returns `0` (a valid-looking wrong rate), no retry, logs nothing useful.

### After

```python
class RateUnavailable(Exception):
    pass

RETRYABLE = {429, 502, 503, 504}

def get_rate(currency: str) -> Decimal:
    for attempt in range(4):
        try:
            r = session.get(f"{API}/rates/{currency}", timeout=(2, 5))
            if r.status_code in RETRYABLE:
                raise requests.HTTPError(response=r)
            r.raise_for_status()
            return Decimal(r.json()["rate"])
        except (requests.Timeout, requests.ConnectionError, requests.HTTPError) as err:
            status = getattr(err.response, "status_code", None)
            if status is not None and status not in RETRYABLE:
                raise RateUnavailable(f"rate for {currency}: HTTP {status}") from err
            if attempt == 3:
                raise RateUnavailable(f"rate for {currency} after 4 attempts") from err
            time.sleep(random.uniform(0, min(10, 0.2 * 2 ** attempt)))
```

### API error response (Problem Details)

```json
{
  "type": "https://api.example.com/errors/validation",
  "title": "Invalid request",
  "status": 422,
  "detail": "2 fields are invalid.",
  "instance": "/orders",
  "request_id": "req_7Hc2x",
  "errors": [
    { "field": "quantity", "code": "min", "message": "Must be at least 1." },
    { "field": "email", "code": "format", "message": "Must be a valid email address." }
  ]
}
```

## Anti-patterns

- ❌ `catch (e) {}` or `except: pass` → ✅ handle specifically or propagate.
- ❌ Returning `null`, `-1` or `0` to signal failure → ✅ typed errors or result types.
- ❌ Logging and rethrowing at every layer → ✅ wrap with context; log once where handled.
- ❌ Retrying non-idempotent POSTs blindly → ✅ idempotency keys or no retry.
- ❌ HTTP calls without timeouts → ✅ explicit connect and read timeouts.
- ❌ "An error occurred" → ✅ what happened, what to do, and a request ID.

## Output format

When writing or reviewing error handling: start with a table of failure modes for the code (failure → category → handling → user impact), then give the corrected code, then the tests that inject each failure. For API design, include the error response schema and the status-code mapping.

## References

- RFC 9457, Problem Details for HTTP APIs
- AWS Architecture Blog, "Exponential Backoff and Jitter"
- Michael Nygard, "Release It!" (timeouts, circuit breakers, bulkheads)
- Google SRE Book, chapters on handling overload and cascading failures

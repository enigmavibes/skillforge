---
name: concurrency
description: Write correct concurrent code — choose between threads, processes and async I/O, find and prevent race conditions, use locks and atomics correctly, avoid deadlocks, design idempotent operations and queues, and test concurrent behaviour. Use when code runs in parallel or asynchronously, a bug appears only under load, or designing workers, background jobs or shared state.
license: MIT
metadata:
  title: Concurrency
  topic: concurrency
  tags: concurrency, async, threads, race-conditions, deadlocks, idempotency, queues
  version: 1.0.0
  author: enigmavibes
---

# Concurrency

Concurrent code fails in ways that are rare, timing-dependent and hard to reproduce, so correctness must come from design rather than testing alone. The best strategy is to avoid shared mutable state; when you can't, protect it with the simplest correct primitive, keep critical sections tiny, and make every externally visible operation idempotent. Choose the concurrency model from the workload: I/O-bound or CPU-bound.

## When to use

- Code uses threads, async/await, goroutines, actors, workers or multiple processes.
- A bug appears only under load, intermittently, or "once a week in production".
- Designing background jobs, message consumers, schedulers or parallel pipelines.
- Shared state (caches, counters, connection pools) is accessed by several tasks.
- Two requests can modify the same database row or resource at the same time.

## When not to use

- General debugging of deterministic bugs → use `systematic-debugging`.
- Speeding up code that's single-threaded and slow for algorithmic reasons → use `performance-optimization` or `algorithmic-problem-solving`.
- Cross-service architecture (queues, sagas at system scale) → use `system-design`; this skill covers the code level.

## Workflow

1. **Classify the workload.** I/O-bound (network, disk, DB) → async I/O or a thread pool. CPU-bound → processes or native threads across cores (in CPython, processes or free-threaded builds; in Node, worker threads).
2. **List shared mutable state.** Every variable, object, file, row or external resource touched by more than one task.
3. **Eliminate sharing where possible:** immutability, message passing (channels, queues, actors), per-task copies, confinement to one thread/event loop.
4. **Protect what remains** with the simplest primitive: atomic, lock/mutex, read-write lock, database transaction or row lock, optimistic concurrency (version column / compare-and-set).
5. **Define a lock order** if multiple locks are ever held together; add timeouts.
6. **Make side effects idempotent** (idempotency keys, upserts, dedup tables) because retries and at-least-once delivery will happen.
7. **Bound everything:** pool sizes, queue lengths, concurrency limits, timeouts — unbounded concurrency becomes an outage.
8. **Test with stress and tooling:** race detectors, many iterations, randomized scheduling, load tests.

## Best practices

### Choosing the model

- **Async I/O for many concurrent waits** (thousands of sockets): asyncio, Node.js, Tokio, Kotlin coroutines, C# async. Never block the event loop — move CPU work or blocking calls to a thread/process pool (`asyncio.to_thread`, `spawn_blocking`).
- **Threads for moderate I/O concurrency** with blocking libraries; size pools deliberately (I/O-bound: tens to low hundreds; CPU-bound: ≈ number of cores).
- **Processes for CPU-bound work** in runtimes with a global lock, and for isolation.
- **Go: goroutines + channels;** "share memory by communicating". Use `sync.Mutex` for simple shared state; channels for ownership transfer and pipelines.
- **Virtual threads (Java 21+)** make blocking-style code scale for I/O; avoid pinning by not holding `synchronized` across blocking calls on older JDKs.

### Races and shared state

- **Recognize check-then-act and read-modify-write** as race patterns: `if not exists: create`, `count = count + 1`, `balance -= amount`. They need atomicity.
- **Use atomics for single counters/flags** (`AtomicInteger`, `sync/atomic`, `std::atomic`); locks for invariants spanning several fields.
- **Keep critical sections minimal:** never do I/O, network calls or user callbacks while holding a lock.
- **Publish immutable snapshots** instead of mutating shared structures (copy-on-write config, persistent data structures).
- **Use thread-safe collections** (`ConcurrentHashMap`, `queue.Queue`, `sync.Map` for specific cases) — but compound operations still need atomic APIs (`computeIfAbsent`).
- **In async code, `await` is a yield point:** state read before an `await` may be stale after it. Use `asyncio.Lock` or design without shared state.

### Database-level concurrency

- **Push atomicity into the database:** `UPDATE accounts SET balance = balance - :amt WHERE id = :id AND balance >= :amt` and check the affected row count.
- **Use unique constraints** to make "create if not exists" safe (`INSERT … ON CONFLICT DO NOTHING`).
- **Optimistic locking** with a `version` column for low-contention edits; `SELECT … FOR UPDATE` (pessimistic) for hot rows with short transactions; `SKIP LOCKED` for job queues in Postgres.
- **Know your isolation level:** most databases default to Read Committed, which allows lost updates and write skew; use Serializable or explicit locks for invariants across rows.

### Deadlock avoidance

- **Acquire multiple locks in one global order** (e.g. by account ID ascending).
- **Never call unknown code while holding a lock.**
- **Use timeouts** (`tryLock(timeout)`, `lock_timeout` in Postgres) and retry with jitter.
- **Prefer one coarse lock to many fine ones** until profiling proves contention.
- **Beware async deadlocks:** blocking on a future from inside the event loop, or awaiting a task that awaits you.

### Idempotency and queues

- **Assume at-least-once delivery.** Message brokers, webhooks and client retries all redeliver.
- **Use idempotency keys:** client sends `Idempotency-Key`; server stores key → result for 24–72 h and returns the stored result for duplicates.
- **Make consumers idempotent** with dedup tables or natural upserts; commit the offset/ack only after the side effect succeeds.
- **Use the transactional outbox** to update the database and publish an event atomically.
- **Bound queues and apply backpressure;** use dead-letter queues after N failed attempts (e.g. 5) with alerts.
- **Order only where needed:** partition by key (Kafka partition key, SQS FIFO group) instead of global ordering.

### Cancellation, timeouts and lifecycle

- **Every wait has a timeout;** propagate cancellation (context in Go, `AbortSignal` in JS, `CancellationToken` in .NET, task cancellation in asyncio).
- **Use structured concurrency** (`asyncio.TaskGroup`, Kotlin `coroutineScope`, Trio nurseries, Go `errgroup`) so child tasks can't leak and errors propagate.
- **Shut down gracefully:** stop accepting work, drain in-flight tasks within a deadline, then exit.

### Testing concurrent code

- **Run race detectors:** `go test -race`, ThreadSanitizer (`-fsanitize=thread`) for C/C++/Rust, Java's jcstress for low-level code.
- **Stress tests:** run the operation from 50–100 tasks thousands of times and assert invariants (final balance, unique IDs).
- **Control scheduling in tests:** inject latches/barriers to force the interleaving you fear; use deterministic simulation where available (loom for Rust, virtual-time schedulers).
- **Load test** realistic concurrency before production (k6, Gatling, Locust).

## Checklist

- [ ] Workload classified (I/O vs CPU) and model chosen accordingly.
- [ ] All shared mutable state listed; sharing minimized.
- [ ] Remaining shared state protected with atomics, locks or DB constraints.
- [ ] No I/O or callbacks inside critical sections; lock order defined.
- [ ] Every wait has a timeout; cancellation propagates; tasks can't leak.
- [ ] Side effects idempotent; consumers handle duplicates.
- [ ] Concurrency, pools and queues are bounded with backpressure.
- [ ] Race detector and stress tests run.

## Examples

### Lost update (before)

```python
async def withdraw(account_id, amount):
    acct = await db.fetch_one("SELECT balance FROM accounts WHERE id=$1", account_id)
    if acct["balance"] < amount:
        raise InsufficientFunds()
    await db.execute("UPDATE accounts SET balance=$1 WHERE id=$2",
                     acct["balance"] - amount, account_id)  # two concurrent calls can both pass the check
```

### Atomic in the database (after)

```python
async def withdraw(account_id, amount):
    updated = await db.execute(
        "UPDATE accounts SET balance = balance - $1 WHERE id = $2 AND balance >= $1",
        amount, account_id)
    if updated.rowcount == 0:
        raise InsufficientFunds()
```

### Bounded concurrency with structured cleanup (Go)

```go
g, ctx := errgroup.WithContext(ctx)
g.SetLimit(16) // at most 16 concurrent fetches
for _, url := range urls {
    g.Go(func() error {
        reqCtx, cancel := context.WithTimeout(ctx, 5*time.Second)
        defer cancel()
        return fetch(reqCtx, url)
    })
}
if err := g.Wait(); err != nil { return err }
```

## Anti-patterns

- ❌ `sleep()` to "fix" a race → ✅ synchronize on the actual condition.
- ❌ Blocking calls (`requests`, `fs.readFileSync`) inside async handlers → ✅ async clients or offload to a pool.
- ❌ Spawning one task per item for 1M items → ✅ bounded worker pool or semaphore.
- ❌ Holding a lock while calling an HTTP API → ✅ compute outside, lock only to swap state.
- ❌ "Exactly-once" assumed from the broker → ✅ idempotent consumers.
- ❌ Fire-and-forget tasks without error handling → ✅ structured concurrency with awaited results.

## Output format

When reviewing or writing concurrent code: first list the shared state and the possible interleavings that break invariants (as numbered timelines: "T1 reads 100, T2 reads 100, T1 writes 50, T2 writes 70"). Then give the fixed code, the primitive chosen and why, and a stress or race-detector test that would have caught the bug.

## References

- Brian Goetz et al., "Java Concurrency in Practice"
- Martin Kleppmann, "Designing Data-Intensive Applications" (transactions, isolation)
- Go blog, "Share Memory By Communicating" and the Go memory model
- Nathaniel J. Smith, "Notes on structured concurrency"

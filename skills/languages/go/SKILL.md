---
name: go
description: Write idiomatic Go with wrapped errors, small consumer-defined interfaces, safe goroutines with context cancellation, a simple project layout and table-driven tests run under the race detector. Use when writing or reviewing Go code, designing a Go service or CLI, debugging goroutine leaks or races, or structuring a Go module.
license: MIT
metadata:
  title: Go
  topic: go
  tags: go, golang, concurrency, goroutines, context, errors, testing
  version: 1.0.0
  author: enigmavibes
---

# Go

Write Go the way the Go team and standard library do: simple, explicit, boring in the best sense. Errors are values that get handled or wrapped with context, interfaces are small and defined where they are used, every goroutine has a clear owner and a way to stop, and the toolchain (`gofmt`, `go vet`, `go test -race`, `staticcheck`) is the first reviewer.

## When to use

- Writing a Go service, CLI, library or worker.
- Reviewing Go code for idiom, error handling or concurrency safety.
- Debugging goroutine leaks, deadlocks, data races or context cancellation issues.
- Laying out a new module or reorganising packages.

## When not to use

- Container packaging of the binary → `dockerfile-best-practices`.
- General API design independent of language → the engineering skills.
- Ownership/lifetime questions in a systems language without GC → `rust`.

## Workflow

1. **Start with the module.** `go mod init github.com/org/app`, Go version in `go.mod` (1.23+), `toolchain` line if the team pins one.
2. **Design packages around what they provide,** not what they contain: `billing`, `storage`, `httpapi` — never `utils`, `common`, `models`.
3. **Write the happy path flat** with early returns on error; keep functions short enough that `if err != nil` blocks are readable.
4. **Pass `context.Context` as the first parameter** of anything that does I/O or may block, and honour cancellation.
5. **Test with table-driven tests and `t.Run` subtests;** use `httptest` for HTTP, interfaces at the consumer for fakes.
6. **Gate:** `gofmt -l .` empty, `go vet ./...`, `staticcheck ./...` (or `golangci-lint run`), `go test -race -count=1 ./...`, `govulncheck ./...`.

## Best practices

### Errors

- **Handle or return every error — once.** Either log it or return it, not both, or you get duplicate noisy logs.
- **Wrap with context using `%w`:** `fmt.Errorf("load user %d: %w", id, err)`. Messages are lowercase, no trailing punctuation, and read as a chain: `load user 42: query: connection refused`.
- **Inspect with `errors.Is` and `errors.As`,** never by comparing strings. Expose sentinel errors (`var ErrNotFound = errors.New("not found")`) or typed errors for conditions callers must branch on.
- **Use `errors.Join`** when collecting multiple failures (e.g. closing several resources).
- **Panic only for programmer bugs** (impossible states, failed `Must*` at init). Never panic across a package API for runtime conditions.

### Interfaces and types

- **Accept interfaces, return concrete structs.** Define the interface in the consuming package, with only the methods it needs (often one or two).
- **Do not create an interface until there are two implementations or a test needs a fake.**
- **Make the zero value useful** (`sync.Mutex`, `bytes.Buffer` style); otherwise provide a `New…` constructor and keep fields unexported.
- **Use generics for containers and algorithms** over many types (`slices`, `maps`, a typed cache), not to emulate class hierarchies.
- **Pointer receivers when the method mutates or the struct is large;** be consistent per type.

### Concurrency

- **Every goroutine needs an owner and an exit.** Before writing `go f()`, answer: who waits for it, and what makes it stop?
- **Use `errgroup.Group` with `WithContext`** to run related goroutines, cancel siblings on first error and collect the error. `SetLimit(n)` bounds concurrency.
- **Propagate `ctx` and select on `ctx.Done()`** in any loop that blocks on channels or timers.
- **The sender closes the channel,** never the receiver; closing signals "no more values", not "stop".
- **Share memory by communicating, but use a `sync.Mutex` when it is simpler.** A mutex guarding a map is clearer than a goroutine-and-channels actor for most caches.
- **Run tests with `-race` in CI.** A data race is undefined behaviour, not a flaky test.
- **Never start goroutines in `init` or library constructors** without a `Close`/`Shutdown` method.

### Project layout and APIs

- **Small module: flat is fine.** `main.go` plus a few packages. Larger: `cmd/<binary>/main.go`, `internal/…` for non-exported packages. Skip `pkg/` unless you publish packages for others.
- **`main` stays thin:** parse config, wire dependencies, call `run(ctx) error`, exit non-zero on error.
- **HTTP:** the Go 1.22+ `net/http` mux supports methods and path params (`mux.HandleFunc("GET /users/{id}", h)`); set server timeouts (`ReadHeaderTimeout`, `ReadTimeout`, `WriteTimeout`, `IdleTimeout`).
- **Logging:** `log/slog` with structured key/values; JSON handler in production.
- **Graceful shutdown:** `signal.NotifyContext(ctx, os.Interrupt, syscall.SIGTERM)` then `srv.Shutdown(ctx)` with a timeout.

### Testing

- **Table-driven tests** with named cases and `t.Run(tc.name, …)`; call `t.Parallel()` where safe.
- **Compare with `cmp.Diff`** (go-cmp) or `reflect.DeepEqual`; print `got` vs `want` clearly.
- **Use `t.Cleanup`, `t.TempDir`, `t.Setenv`** instead of manual teardown.
- **Benchmarks** with `b.Loop()` (Go 1.24) or `for range b.N`; profile with `pprof` before optimising.

## Checklist

- [ ] `gofmt`, `go vet`, `staticcheck`/`golangci-lint` clean.
- [ ] Every error handled once, wrapped with `%w` and useful context.
- [ ] Callers branch on errors with `errors.Is/As`, never string matching.
- [ ] Interfaces small and defined in the consumer package.
- [ ] Every goroutine has an owner, a cancellation path, and is waited on.
- [ ] `context.Context` first parameter for blocking/I/O functions; no contexts stored in structs.
- [ ] HTTP servers have timeouts and graceful shutdown.
- [ ] `go test -race ./...` and `govulncheck ./...` pass in CI.

## Examples

### Before: leaked goroutines, lost errors

```go
func FetchAll(urls []string) []string {
    results := []string{}
    for _, u := range urls {
        go func() {
            resp, _ := http.Get(u)
            body, _ := io.ReadAll(resp.Body)
            results = append(results, string(body)) // data race
        }()
    }
    time.Sleep(2 * time.Second)
    return results
}
```

### After: bounded, cancellable, race-free

```go
func FetchAll(ctx context.Context, client *http.Client, urls []string) ([]string, error) {
    results := make([]string, len(urls))
    g, ctx := errgroup.WithContext(ctx)
    g.SetLimit(8)
    for i, u := range urls {
        g.Go(func() error {
            req, err := http.NewRequestWithContext(ctx, http.MethodGet, u, nil)
            if err != nil {
                return fmt.Errorf("build request %s: %w", u, err)
            }
            resp, err := client.Do(req)
            if err != nil {
                return fmt.Errorf("get %s: %w", u, err)
            }
            defer resp.Body.Close()
            if resp.StatusCode != http.StatusOK {
                return fmt.Errorf("get %s: status %d", u, resp.StatusCode)
            }
            body, err := io.ReadAll(io.LimitReader(resp.Body, 1<<20))
            if err != nil {
                return fmt.Errorf("read %s: %w", u, err)
            }
            results[i] = string(body) // each goroutine writes its own index
            return nil
        })
    }
    if err := g.Wait(); err != nil {
        return nil, err
    }
    return results, nil
}
```

### Table-driven test

```go
func TestParsePort(t *testing.T) {
    tests := []struct {
        name    string
        in      string
        want    int
        wantErr bool
    }{
        {"valid", "8080", 8080, false},
        {"zero", "0", 0, true},
        {"too large", "70000", 0, true},
        {"not a number", "http", 0, true},
    }
    for _, tc := range tests {
        t.Run(tc.name, func(t *testing.T) {
            got, err := ParsePort(tc.in)
            if (err != nil) != tc.wantErr || got != tc.want {
                t.Fatalf("ParsePort(%q) = %d, %v; want %d, err=%v", tc.in, got, err, tc.want, tc.wantErr)
            }
        })
    }
}
```

## Anti-patterns

- ❌ `result, _ := doThing()` → ✅ handle the error or document why it is safe to ignore.
- ❌ `log.Println(err); return err` → ✅ return the wrapped error; log once at the top.
- ❌ `if err.Error() == "not found"` → ✅ `errors.Is(err, ErrNotFound)`.
- ❌ A 15-method `Repository` interface in the provider package → ✅ a 2-method interface where it is consumed.
- ❌ `time.Sleep` to wait for goroutines → ✅ `sync.WaitGroup` or `errgroup`.
- ❌ Storing `context.Context` in a struct field → ✅ pass it per call.
- ❌ `package utils` → ✅ name packages by responsibility.
- ❌ `http.Get` with the default client in production → ✅ a configured `*http.Client` with `Timeout`.

## Output format

When writing code: give complete files with package clause and imports, formatted as `gofmt` would, plus the commands to run and test. When reviewing: order findings Races/leaks → Error handling → API design → Style, citing the line and giving the corrected code. Explain any concurrency fix in terms of ownership: who starts, who stops, who waits.

## References

- Effective Go and the Go Code Review Comments wiki
- Go blog posts on errors, context and generics
- Google Go Style Guide
- "Concurrency in Go" by Katherine Cox-Buday

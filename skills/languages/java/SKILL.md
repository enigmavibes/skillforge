---
name: java
description: Write modern Java 21+ with records, sealed types, pattern matching, judicious streams, virtual threads and sensible Optional usage, built and tested with Maven or Gradle and JUnit 5. Use when writing or reviewing Java, modernising legacy Java 8 code, modelling domain types, handling concurrency, or setting up a Java build.
license: MIT
metadata:
  title: Java
  topic: java
  tags: java, jvm, records, virtual-threads, streams, junit, gradle
  version: 1.0.0
  author: enigmavibes
---

# Java

Write Java that uses the language as it exists today, not as it was in 2014. Records replace boilerplate data classes, sealed interfaces plus pattern matching replace visitor hierarchies, virtual threads make blocking code scale, and immutability is the default. Keep code plain and explicit; frameworks are welcome but should not hide simple logic.

## When to use

- Writing new Java services, libraries or CLIs on Java 21 LTS or later (25 LTS where available).
- Modernising Java 8/11 code: anonymous classes, mutable POJOs, `instanceof` casts, thread pools.
- Designing domain models, value objects and result types.
- Concurrency: thread pools vs virtual threads, structured concurrency.
- Setting up Maven/Gradle, JUnit 5, static analysis.

## When not to use

- Spring-specific configuration and annotations in depth → follow the framework docs; this skill covers the language.
- Kotlin code → different idioms; only borrow general JVM advice.
- SQL inside repositories → `sql`.

## Workflow

1. **Confirm the JDK and build tool.** `java -version`, `maven.compiler.release` or Gradle `toolchain { languageVersion = JavaLanguageVersion.of(21) }`.
2. **Model data with records and sealed interfaces;** keep entities (mutable, identity-based) separate from value objects (records).
3. **Write small final classes with constructor injection,** no static mutable state.
4. **Handle absence and failure explicitly:** `Optional` for return values that may be missing, exceptions for exceptional failure, sealed result types where callers must branch.
5. **Test with JUnit 5 + AssertJ;** `@ParameterizedTest` for edge cases; Testcontainers for real databases.
6. **Gate:** compile with `-Xlint:all -Werror`, run Error Prone or SpotBugs, format with google-java-format or Spotless, run tests and the OWASP/`dependency-check` or Dependabot scan.

## Best practices

### Modern language features

- **Records for immutable data carriers.** Validate in the compact constructor; copy mutable inputs with `List.copyOf`.
- **Sealed interfaces for closed hierarchies:** `sealed interface Payment permits Card, Transfer, Wallet`. The compiler then checks exhaustiveness in `switch`.
- **Pattern matching for `switch` and record deconstruction** (Java 21) instead of `instanceof` chains and casts.
- **`var` for locals when the type is obvious from the right-hand side;** spell it out when it aids reading.
- **Text blocks** (`"""`) for SQL, JSON and multi-line strings.
- **Unmodifiable collections by default:** `List.of`, `Map.of`, `Stream.toList()`; mutate only local builders.
- **Sequenced collections** (Java 21): `getFirst()`, `getLast()`, `reversed()` instead of index arithmetic.

### Streams and Optional

- **Use streams for linear transformations** (filter → map → collect). Use a loop when you need checked exceptions, early exit with complex state, or more than ~4 chained steps that are hard to read.
- **No side effects in stream lambdas** other than the terminal operation. Never mutate external collections from `map`/`filter`.
- **Avoid `parallelStream()`** unless you have measured a CPU-bound workload on large data; it uses the common pool and often slows things down.
- **`Optional` is for return types only.** Not for fields, parameters or collections. Never call `get()` without a check; use `orElseThrow`, `map`, `orElse`, `ifPresentOrElse`.
- **Return empty collections, never `null` collections.**

### Exceptions

- **Unchecked exceptions for programming errors and most domain failures;** checked exceptions only when callers can realistically recover.
- **Never swallow:** `catch (Exception e) {}` hides bugs. Add context and rethrow with the cause: `throw new OrderException("charging order " + id, e)`.
- **Try-with-resources** for every `AutoCloseable` (streams, connections, executors in Java 21+).
- **Validate arguments early** with `Objects.requireNonNull` and explicit checks at public boundaries.

### Concurrency

- **Virtual threads for blocking I/O workloads:** `Executors.newVirtualThreadPerTaskExecutor()` or `spring.threads.virtual.enabled=true`. Write simple blocking code; do not pool virtual threads.
- **Avoid pinning:** long `synchronized` blocks around blocking I/O pin carrier threads before Java 24; prefer `ReentrantLock` there.
- **Platform thread pools for CPU-bound work,** sized near the core count.
- **Prefer immutable shared state;** otherwise `ConcurrentHashMap`, atomics, or a lock with a clearly documented guarded field.
- **Do not use `ThreadLocal` for request context with millions of virtual threads;** consider `ScopedValue` (finalised in Java 25).
- **Always set timeouts** on HTTP clients (`HttpClient.newBuilder().connectTimeout(...)`) and futures (`orTimeout`).

### Build and tooling

- **Pin the toolchain** and plugin versions; use the Maven/Gradle wrapper committed to the repo.
- **Dependency hygiene:** a BOM for aligned versions (Spring, Jackson, JUnit), `dependencyManagement`, no version ranges.
- **Static analysis in CI:** Error Prone or SpotBugs, plus Checkstyle/Spotless for format; fail the build on warnings for new code.
- **Logging with SLF4J** and parameterised messages: `log.info("order {} paid", id)`.

## Checklist

- [ ] Java 21+ toolchain pinned in the build; wrapper committed.
- [ ] Data carriers are records; closed hierarchies are sealed; switches over them are exhaustive without `default`.
- [ ] No `null` returned for collections; `Optional` only as return type.
- [ ] No swallowed exceptions; causes preserved; resources in try-with-resources.
- [ ] Streams are side-effect free and readable; no unjustified `parallelStream`.
- [ ] Blocking I/O uses virtual threads or bounded pools with timeouts.
- [ ] Shared mutable state is avoided or explicitly guarded.
- [ ] JUnit 5 tests with parameterised edge cases; static analysis clean.

## Examples

### Before (Java 8 style)

```java
public class Shape { public String type; public double a, b; }

double area(Object o) {
    if (o instanceof Shape) {
        Shape s = (Shape) o;
        if (s.type.equals("circle")) return Math.PI * s.a * s.a;
        if (s.type.equals("rect")) return s.a * s.b;
    }
    return 0; // silently wrong for unknown shapes
}
```

### After (Java 21)

```java
sealed interface Shape permits Circle, Rect {}
record Circle(double radius) implements Shape {
    Circle { if (radius <= 0) throw new IllegalArgumentException("radius must be > 0"); }
}
record Rect(double width, double height) implements Shape {}

static double area(Shape shape) {
    return switch (shape) {
        case Circle(double r) -> Math.PI * r * r;
        case Rect(double w, double h) -> w * h;
    }; // adding a new Shape is a compile error here until handled
}
```

### Virtual threads with timeouts

```java
try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {
    List<Future<Price>> futures = skus.stream()
        .map(sku -> executor.submit(() -> priceClient.fetch(sku))) // blocking call, cheap thread
        .toList();
    List<Price> prices = new ArrayList<>();
    for (Future<Price> f : futures) prices.add(f.get(2, TimeUnit.SECONDS));
    return prices;
}
```

### Parameterised test

```java
@ParameterizedTest
@CsvSource({"1, 3.14159", "2, 12.56637"})
void circleArea(double r, double expected) {
    assertThat(area(new Circle(r))).isCloseTo(expected, within(1e-4));
}
```

## Anti-patterns

- ❌ Getter/setter POJOs for values → ✅ records.
- ❌ `if (x instanceof A) { A a = (A) x; … }` chains → ✅ `switch` with type and record patterns.
- ❌ `Optional<List<T>>` or `Optional` fields → ✅ empty list; nullable field documented, or redesign.
- ❌ `optional.get()` → ✅ `orElseThrow(() -> new NotFound(id))`.
- ❌ `catch (Exception e) { e.printStackTrace(); }` → ✅ log once with context or rethrow wrapped.
- ❌ Fixed pool of 200 platform threads for blocking HTTP calls → ✅ virtual threads with timeouts.
- ❌ `list.stream().forEach(x -> other.add(x))` → ✅ `.toList()` or `.collect(...)`.
- ❌ `Date`/`Calendar` → ✅ `java.time` (`Instant`, `LocalDate`, `ZonedDateTime`).

## Output format

When writing code: give complete compilable classes with package and imports, the minimum Java version used, and the build snippet if new dependencies are needed. When modernising: show before/after for each pattern and note which Java version unlocks it. When reviewing: order Correctness → Exceptions/resources → Concurrency → Design → Style.

## References

- Java Language Specification and JDK Enhancement Proposals (JEPs 395, 409, 440, 441, 444)
- "Effective Java" (3rd edition) by Joshua Bloch
- JUnit 5 User Guide and AssertJ documentation
- Inside.java and the OpenJDK documentation

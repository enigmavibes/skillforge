---
name: database-indexing
description: Design, review and tune relational database indexes using B-tree fundamentals, composite column order, covering and partial indexes, and EXPLAIN ANALYZE evidence while weighing write cost. Use when a query is slow, designing a schema or migration, reviewing indexes in a PR, or reading a query plan in PostgreSQL or MySQL.
license: MIT
metadata:
  title: Database Indexing
  topic: indexing
  tags: database, indexing, postgresql, mysql, sql, performance, query-plan
  version: 1.0.0
  author: enigmavibes
---

# Database Indexing

Make queries fast with the fewest, best-chosen indexes, and prove it with query plans rather than guesses. Every index must earn its write and storage cost by serving real, frequent queries.

## When to use

- A query or endpoint is slow and the database is the suspect.
- Designing tables, constraints and indexes for a new feature or migration.
- Reviewing a PR that adds or changes indexes or heavy queries.
- Reading `EXPLAIN` / `EXPLAIN ANALYZE` output and deciding what to change.
- Auditing an existing database for unused, duplicate or missing indexes.

## When not to use

- Analytical columnar warehouses (BigQuery, Snowflake, ClickHouse) where clustering/partitioning replaces B-tree indexes — principles differ.
- General statistical analysis of query results → use `exploratory-data-analysis`.
- Full-text relevance and semantic search design → use `rag-systems` (or the engine's full-text docs).

## Workflow

1. **Find the real offenders.** Use `pg_stat_statements` (PostgreSQL) or the slow query log / Performance Schema (MySQL). Rank by total time (calls × mean), not only by the slowest single call.
2. **Get the actual plan.** `EXPLAIN (ANALYZE, BUFFERS) <query>` with realistic parameters on production-like data volume. Plans on a 1,000-row dev table are meaningless.
3. **Read the plan bottom-up.** Look for Seq Scans on large tables with selective filters, row-estimate errors > 10×, Sort or Hash nodes spilling to disk, Nested Loops with large outer sides, high `Rows Removed by Filter`.
4. **Design the index from the query shape.** Equality columns first, then the range or sort column; add `INCLUDE` columns for index-only scans; consider a partial index if the query always filters on a constant.
5. **Check existing indexes.** Can an existing index be extended instead of adding a new one? Is a new one a left-prefix duplicate of another?
6. **Create safely.** `CREATE INDEX CONCURRENTLY` (PostgreSQL) or online DDL (`ALGORITHM=INPLACE, LOCK=NONE` in MySQL) on live tables.
7. **Verify.** Re-run `EXPLAIN ANALYZE`; confirm the index is used, time and buffers dropped. Then watch write latency and index usage stats over the following days.

## Best practices

### B-tree fundamentals

- **A B-tree is a sorted list of keys with a tree on top.** It serves equality, ranges, prefix `LIKE 'abc%'`, `ORDER BY` and `MIN/MAX` on the leading columns. It cannot serve `LIKE '%abc'` or functions of the column unless indexed as an expression.
- **Selectivity matters.** An index on a boolean or a 3-value status column rarely helps alone; the planner reads the table when a filter returns more than roughly 5–20% of rows.
- **Index the expression you query.** `WHERE lower(email) = $1` needs `CREATE INDEX ON users (lower(email))`.
- **Keep types aligned.** Comparing a `varchar` column to a numeric parameter or an implicit cast can disable the index.

### Composite indexes

- **Order: equality → range/sort.** For `WHERE tenant_id = ? AND status = ? AND created_at > ? ORDER BY created_at`, use `(tenant_id, status, created_at)`.
- **Leftmost-prefix rule.** `(a, b, c)` serves `a`, `a,b`, `a,b,c` — not `b` alone or `c` alone (PostgreSQL skip scan from v18 helps only when `a` has few distinct values).
- **One composite often beats several singles.** Bitmap-ANDing three single-column indexes is slower than one well-ordered composite.
- **Match sort direction for mixed orders:** `ORDER BY score DESC, id ASC` → `(score DESC, id)`.

### Covering and partial indexes

- **Covering (`INCLUDE`) indexes enable index-only scans.** `CREATE INDEX ON orders (customer_id, created_at) INCLUDE (total)` answers "list totals by customer" without touching the heap. In PostgreSQL this needs a well-vacuumed visibility map.
- **Partial indexes for skewed predicates.** `CREATE INDEX ON jobs (run_at) WHERE status = 'pending'` stays tiny when 99% of jobs are done.
- **Partial unique indexes enforce conditional uniqueness:** `UNIQUE (email) WHERE deleted_at IS NULL`.

### Other index types (PostgreSQL)

- **GIN** for `jsonb` containment, arrays and full-text (`tsvector`); **trigram GIN** (`pg_trgm`) for `ILIKE '%term%'`.
- **BRIN** for huge append-only tables ordered by time — kilobytes instead of gigabytes.
- **HNSW (pgvector)** for embedding similarity search.

### Write cost and hygiene

- **Every index slows every INSERT and many UPDATEs** and consumes RAM and disk. A write-heavy table with 12 indexes is a smell.
- **Drop unused and duplicate indexes.** Check `pg_stat_user_indexes.idx_scan = 0` over a representative period (and on replicas) before dropping.
- **Foreign keys need indexes on the referencing column** in PostgreSQL, or deletes on the parent table scan the child.
- **Keep statistics fresh.** `ANALYZE` after bulk loads; raise `default_statistics_target` or create extended statistics for correlated columns when estimates are wrong.

### Query-side traps

- **`OR` across different columns** often defeats a single index → rewrite as `UNION ALL` or ensure each branch is indexed.
- **Leading wildcards, functions on columns, and implicit casts** prevent index use.
- **`OFFSET` pagination** reads and discards rows → use keyset pagination (`WHERE (created_at, id) < ($1, $2) ORDER BY created_at DESC, id DESC LIMIT 50`) with a matching index.
- **`SELECT *`** prevents index-only scans; select the columns you need.

## Checklist

- [ ] Slow queries identified from statistics, ranked by total time.
- [ ] `EXPLAIN (ANALYZE, BUFFERS)` captured on production-scale data before the change.
- [ ] Index column order: equality, then range/sort; sort directions match.
- [ ] `INCLUDE` or partial index considered.
- [ ] No left-prefix duplicate of an existing index.
- [ ] Created `CONCURRENTLY` / online on live tables; migration has no long lock.
- [ ] Plan re-checked after: index used, time and buffers reduced.
- [ ] Write overhead acceptable; unused indexes scheduled for removal.
- [ ] Foreign-key columns indexed.

## Examples

### Slow tenant listing

```sql
-- Query (p95 1.8 s, 40k calls/day)
SELECT id, title, created_at FROM tickets
WHERE tenant_id = $1 AND status = 'open'
ORDER BY created_at DESC LIMIT 50;

-- Plan before: Seq Scan on tickets (rows=4.2M) → Sort (external merge, 180MB)

CREATE INDEX CONCURRENTLY tickets_tenant_open_created_idx
  ON tickets (tenant_id, created_at DESC)
  INCLUDE (title)
  WHERE status = 'open';

-- Plan after: Index Only Scan using tickets_tenant_open_created_idx
--   rows=50, Heap Fetches: 0, Execution Time: 0.9 ms
```

Why: `tenant_id` is the equality column, `created_at DESC` matches the sort so no Sort node is needed, the partial predicate keeps the index ~6% of full size, and `INCLUDE (title)` makes it covering.

### Finding unused indexes (PostgreSQL)

```sql
SELECT schemaname, relname, indexrelname, idx_scan,
       pg_size_pretty(pg_relation_size(indexrelid)) AS size
FROM pg_stat_user_indexes
WHERE idx_scan = 0 AND indexrelname NOT LIKE '%_pkey'
ORDER BY pg_relation_size(indexrelid) DESC;
```

## Anti-patterns

- ❌ Indexing every column "just in case" → ✅ indexes derived from actual frequent query shapes.
- ❌ `(created_at, tenant_id)` for tenant-filtered queries → ✅ `(tenant_id, created_at)`.
- ❌ Judging a plan from plain `EXPLAIN` on a dev laptop → ✅ `EXPLAIN (ANALYZE, BUFFERS)` on realistic volume.
- ❌ `CREATE INDEX` on a busy table during peak hours → ✅ `CREATE INDEX CONCURRENTLY` (and handle the invalid-index case if it fails).
- ❌ `WHERE date(created_at) = '2026-12-01'` → ✅ `WHERE created_at >= '2026-12-01' AND created_at < '2026-12-02'`.
- ❌ Deep `OFFSET 100000` pagination → ✅ keyset pagination.
- ❌ Keeping both `(a)` and `(a, b)` → ✅ drop `(a)` unless it is unique or much smaller and hot.

## Output format

For tuning: show the query, the key lines of the plan before, the proposed DDL, the reasoning (column order, covering/partial choices), expected plan after, and the write-cost trade-off. For reviews: list each index as keep / change / drop / add, with a one-line justification and the safe migration statement.

## References

- PostgreSQL documentation: Indexes, Using EXPLAIN, pg_stat_statements
- MySQL Reference Manual: Optimization and InnoDB indexes
- Markus Winand, "SQL Performance Explained" (use-the-index-luke.com)

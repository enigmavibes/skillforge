---
name: sql
description: Write readable, correct SQL using CTEs, the right join types, window functions, sound NULL semantics and safe aggregation, with notes for PostgreSQL, MySQL, SQLite, SQL Server and warehouses. Use when writing or reviewing queries, debugging wrong counts or duplicated rows, building reports, or translating between SQL dialects.
license: MIT
metadata:
  title: SQL
  topic: sql
  tags: sql, postgresql, queries, window-functions, cte, joins, databases
  version: 1.0.0
  author: enigmavibes
---

# SQL

Write SQL that is correct first, readable second and fast third — in that order, because a fast wrong number is worse than no number. Correctness hinges on understanding the grain of every intermediate result, how joins multiply rows, and how NULL behaves in comparisons and aggregates. Readability comes from CTEs, consistent formatting and explicit column lists.

## When to use

- Writing analytical or application queries against a relational database or warehouse.
- Debugging inflated totals, missing rows, or duplicates after a join.
- Rankings, running totals, deduplication, gaps-and-islands, period-over-period.
- Reviewing SQL in PRs, migrations, dbt models or reports.
- Translating a query between Postgres, MySQL, SQLite, SQL Server, BigQuery or Snowflake.

## When not to use

- Schema design, indexing strategy and migrations → database/engineering skills.
- Preventing SQL injection in application code → `secure-coding` (always parameterise).
- Pattern matching on free text better served by a parser → consider `regex` carefully, or full-text search.

## Workflow

1. **State the question and the grain.** "One row per customer per month with revenue" — write it as a comment at the top.
2. **Inspect the tables.** Primary keys, which columns are nullable, and the cardinality of each join (1:1, 1:N, N:M). `SELECT COUNT(*), COUNT(DISTINCT key)` to check uniqueness.
3. **Build in CTEs, one step per CTE,** each with a known grain: filter → join → aggregate → window → final select.
4. **Check row counts after every join.** If the count grows unexpectedly, you have a fan-out.
5. **Validate against a known number** (a dashboard, a hand count on a small slice, a previous report).
6. **Then optimise:** `EXPLAIN (ANALYZE, BUFFERS)` in Postgres, look for sequential scans on large tables, missing indexes on join/filter columns, and huge sorts.

## Best practices

### Readability

- **CTEs over nested subqueries.** Name them for what they contain (`paid_orders`, `monthly_revenue`), not `t1`, `tmp`.
- **Explicit column lists;** never `SELECT *` in production queries, views or inserts — schema changes break them silently.
- **Uppercase keywords or lowercase — pick one;** one clause per line, leading commas or trailing commas consistently, table aliases that mean something (`o` for orders, `c` for customers).
- **Explicit `JOIN … ON`**, never comma joins with conditions in `WHERE`.
- **Comment the non-obvious:** business rules, why a filter exists, known data issues.

### Joins

- **Know what each join keeps:** `INNER` drops unmatched rows, `LEFT` keeps all left rows with NULLs on the right, `FULL` keeps both, `CROSS` multiplies.
- **A filter on the right table in `WHERE` turns a LEFT JOIN into an INNER JOIN.** Put it in the `ON` clause: `LEFT JOIN payments p ON p.order_id = o.id AND p.status = 'ok'`.
- **Avoid fan-out before aggregation.** Joining orders to items and to payments at once multiplies rows; aggregate each child table to the parent grain in its own CTE first, then join.
- **Use `EXISTS` / `NOT EXISTS` for "has any" / "has none"** — it does not duplicate rows and handles NULLs correctly, unlike `NOT IN`.

### NULL semantics

- **`NULL = NULL` is unknown, not true.** Use `IS NULL`, `IS DISTINCT FROM` (Postgres, standard), `<=>` (MySQL), or `IS NOT DISTINCT FROM` for null-safe equality.
- **`NOT IN (subquery)` returns no rows if the subquery yields any NULL.** Use `NOT EXISTS`.
- **Aggregates skip NULLs:** `COUNT(col)` counts non-nulls, `COUNT(*)` counts rows, `AVG` ignores NULLs (which may or may not be what you want). `SUM` over zero rows is NULL — wrap with `COALESCE(SUM(x), 0)`.
- **`COALESCE` deliberately,** not everywhere: replacing NULL with 0 can turn "unknown" into a wrong fact.

### Aggregation

- **Every non-aggregated column in `SELECT` must be in `GROUP BY`** (MySQL's loose mode hides this — enable `ONLY_FULL_GROUP_BY`).
- **`WHERE` filters rows before grouping, `HAVING` filters groups after.**
- **Conditional aggregation** for pivots: `COUNT(*) FILTER (WHERE status = 'paid')` (Postgres/SQLite) or `SUM(CASE WHEN status = 'paid' THEN 1 ELSE 0 END)` everywhere.
- **`COUNT(DISTINCT …)` is a smell after a join** — it often masks a fan-out. Fix the join grain instead.
- **Integer division truncates** in Postgres/SQL Server/SQLite: `1/2 = 0`. Cast: `x::numeric / NULLIF(y, 0)`; `NULLIF` also avoids division by zero.

### Window functions

- **Windows compute per row without collapsing rows:** `ROW_NUMBER()`, `RANK()`, `DENSE_RANK()`, `LAG/LEAD`, `SUM() OVER`, `FIRST_VALUE`.
- **Deduplicate with `ROW_NUMBER() OVER (PARTITION BY key ORDER BY updated_at DESC) = 1`** (or `QUALIFY` in Snowflake/BigQuery/DuckDB).
- **Specify the frame for running totals:** `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`. The default `RANGE` frame treats ties together and surprises people.
- **Make the `ORDER BY` deterministic** by adding a tiebreaker (the primary key).

### Dates and dialects

- **Half-open ranges for time:** `created_at >= '2026-01-01' AND created_at < '2026-02-01'`, not `BETWEEN` with 23:59:59.
- **Store and compare in UTC;** convert to local time only for display.
- **Don't wrap indexed columns in functions in `WHERE`** (`WHERE DATE(created_at) = …`) — it prevents index use; rewrite as a range.
- **Dialect cheatsheet:** limit — `LIMIT` (Postgres/MySQL/SQLite) vs `TOP`/`OFFSET FETCH` (SQL Server); string concat — `||` vs `CONCAT()`/`+`; upsert — `ON CONFLICT` (Postgres/SQLite) vs `ON DUPLICATE KEY UPDATE` (MySQL) vs `MERGE` (SQL Server, Postgres 15+, warehouses); date truncation — `date_trunc` vs `DATE_FORMAT` vs `DATETRUNC` (SQL Server 2022).

## Checklist

- [ ] The grain of the result is stated and verified (`COUNT(*)` vs `COUNT(DISTINCT key)`).
- [ ] Row counts checked after each join; child tables aggregated before joining.
- [ ] No right-table filters in `WHERE` after a `LEFT JOIN` unintentionally.
- [ ] `NOT EXISTS` used instead of `NOT IN` on nullable subqueries.
- [ ] Division protected with `NULLIF` and cast to avoid integer truncation.
- [ ] Time filters are half-open and timezone-aware.
- [ ] Window `ORDER BY` deterministic; frames explicit for running totals.
- [ ] No `SELECT *`; explicit columns; parameters bound, never concatenated.
- [ ] Result validated against a known number.

## Examples

### Before: fan-out inflates revenue

```sql
SELECT c.id, SUM(o.amount) AS revenue, COUNT(p.id) AS payments
FROM customers c
LEFT JOIN orders o ON o.customer_id = c.id
LEFT JOIN payments p ON p.customer_id = c.id
WHERE o.status = 'paid'
GROUP BY c.id;
```

Problems: each order is repeated once per payment (revenue multiplied), and `WHERE o.status` silently turns the LEFT JOIN into an INNER JOIN.

### After: aggregate each child to customer grain, then join

```sql
-- Grain: one row per customer
WITH order_totals AS (
    SELECT customer_id, SUM(amount) AS revenue
    FROM orders
    WHERE status = 'paid'
    GROUP BY customer_id
),
payment_counts AS (
    SELECT customer_id, COUNT(*) AS payments
    FROM payments
    GROUP BY customer_id
)
SELECT c.id,
       COALESCE(ot.revenue, 0)  AS revenue,
       COALESCE(pc.payments, 0) AS payments
FROM customers c
LEFT JOIN order_totals   ot ON ot.customer_id = c.id
LEFT JOIN payment_counts pc ON pc.customer_id = c.id;
```

### Latest row per key and month-over-month growth

```sql
-- Latest status per account (Postgres; use QUALIFY in Snowflake/BigQuery/DuckDB)
SELECT account_id, status, changed_at
FROM (
    SELECT s.account_id, s.status, s.changed_at,
           ROW_NUMBER() OVER (PARTITION BY s.account_id ORDER BY s.changed_at DESC, s.id DESC) AS rn
    FROM account_status s
) ranked
WHERE rn = 1;
```

```sql
-- Grain: one row per month (Postgres)
WITH monthly AS (
    SELECT date_trunc('month', created_at) AS month, SUM(amount) AS revenue
    FROM orders
    WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'
    GROUP BY 1
)
SELECT month, revenue,
       revenue / NULLIF(LAG(revenue) OVER (ORDER BY month), 0) - 1 AS mom_growth
FROM monthly
ORDER BY month;
```

## Anti-patterns

- ❌ `SELECT DISTINCT` to hide duplicates → ✅ find and fix the join that fans out.
- ❌ `WHERE col NOT IN (SELECT nullable_col …)` → ✅ `NOT EXISTS`.
- ❌ `WHERE right_table.col = 'x'` after a LEFT JOIN → ✅ move it into `ON`, or use INNER JOIN intentionally.
- ❌ `BETWEEN '2026-01-01' AND '2026-01-31 23:59:59'` → ✅ `>= '2026-01-01' AND < '2026-02-01'`.
- ❌ `GROUP BY 1, 2, 3` in long-lived code → ✅ named columns (positional is fine for ad-hoc work).
- ❌ `"SELECT … WHERE id = " + userInput` → ✅ bound parameters.
- ❌ Five levels of nested subqueries → ✅ named CTEs, one transformation each.

## Output format

Give the full query formatted with one clause per line, a header comment stating the grain and dialect, and a short list of assumptions (nullable columns, uniqueness, timezone). When debugging, show the diagnostic queries (row counts, uniqueness checks) before the fix. When translating, list every dialect-specific change made.

## References

- PostgreSQL documentation (queries, window functions, EXPLAIN)
- "SQL Performance Explained" by Markus Winand (use-the-index-luke.com)
- "SQL Antipatterns" by Bill Karwin
- Vendor references for MySQL, SQL Server, BigQuery and Snowflake

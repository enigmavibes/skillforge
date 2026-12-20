---
name: Writing Clear SQL
slug: writing-clear-sql
domain: sql
description: Write correct, readable analytical SQL.
keywords: sql, query, join, cte, window function
models: all
version: 1.0.0
---

## When to use
Querying a relational database.

## Practices
- Build complex queries from CTEs (`WITH`), one step per CTE.
- Be explicit: list columns, name every JOIN condition, alias tables.
- Use window functions for running totals/ranks instead of self-joins.
- Filter early; aggregate late; mind NULL semantics in comparisons.

## Pitfalls
- `SELECT *` in production; implicit cross joins; GROUP BY mismatches.

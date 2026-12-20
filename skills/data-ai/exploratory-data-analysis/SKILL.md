---
name: exploratory-data-analysis
description: Run a disciplined exploratory data analysis that profiles a dataset, surfaces missingness, distributions, outliers and relationships, flags data-quality problems and ends in a clear written summary. Use when receiving a new dataset, table or CSV, before modeling or reporting, or when numbers look off and you need to understand the data first.
license: MIT
metadata:
  title: Exploratory Data Analysis
  topic: eda
  tags: eda, data-analysis, pandas, data-quality, profiling, outliers, missing-data
  version: 1.0.0
  author: enigmavibes
---

# Exploratory Data Analysis

Turn an unfamiliar dataset into understood data: what each row is, what each column means, how trustworthy it is, and which patterns are worth pursuing. The standard is a reproducible notebook or script plus a short write-up that a colleague could act on — not a wall of auto-generated plots.

## When to use

- A new CSV, Parquet file, warehouse table or API dump arrives and nobody has looked at it closely.
- Before training a model, building a dashboard or answering a business question with the data.
- A metric suddenly looks wrong and you need to check whether the data or the world changed.
- Auditing a dataset someone else prepared (joins, filters, deduplication).

## When not to use

- Formal hypothesis testing or confidence intervals → use `statistical-thinking`.
- Designing the final charts for an audience → use `data-visualization`.
- Model building and validation → use `machine-learning-models`.
- Experiment readouts → use `ab-testing`.

## Workflow

1. **Frame the questions.** Write down 2–5 questions the data should answer and who will use the answers. EDA without questions becomes endless plotting.
2. **Establish the grain.** State in one sentence what a row represents ("one order line per product per order"). Verify it: check the candidate key is unique (`df.duplicated(subset=keys).sum() == 0`).
3. **Profile shape and types.** Row/column counts, dtypes, memory, date range covered. Fix wrong types early: numeric stored as strings, dates as objects, IDs parsed as floats (leading zeros lost).
4. **Quantify missingness.** Per column: count and % null, plus disguised nulls (`""`, `"N/A"`, `-1`, `0`, `1900-01-01`, `999`). Check whether missingness correlates with other columns or time (MCAR vs not).
5. **Look at univariate distributions.** Numeric: min/p1/p25/median/p75/p99/max, histogram on a sensible scale (log for money, counts, durations). Categorical: cardinality, top-N values with share, long tail size, inconsistent spellings.
6. **Investigate outliers and impossible values.** Negative ages, future dates, totals that don't sum, percentages > 100. Decide per case: data error (fix/drop), legitimate extreme (keep, maybe cap for modeling), or a separate population (segment).
7. **Explore relationships.** Target vs each feature, pairwise correlations (Spearman for skewed data), group-bys by key segments, trends over time. Always check counts behind every rate.
8. **Check integrity across sources.** Join cardinality (did a join fan out rows?), referential integrity, reconciliation to a trusted total (finance report, source-system count).
9. **Write up.** Findings, data-quality issues with severity, open questions, and recommended next steps. Keep the cleaning steps in code, not in a spreadsheet by hand.

## Best practices

### Reproducibility

- **Never edit raw data in place.** Load raw → clean in code → save a derived file. Every decision is auditable and re-runnable when a new extract arrives.
- **Log each cleaning decision with its row impact.** "Dropped 1,204 rows (0.8%) with null `customer_id`" — silent filters are the most common source of wrong conclusions.
- **Pin the extract.** Record the query, timestamp and row count of the snapshot you analyzed.

### Profiling

- **Use quantiles, not just mean and std.** Real data is skewed; p50 and p99 tell you more than the mean. Mean ≫ median signals a heavy right tail.
- **Plot before summarizing.** Identical summary statistics can hide wildly different shapes (bimodal, clipped, spikes at round numbers).
- **Look at raw rows.** `df.sample(20, random_state=0)` plus the top and bottom 10 by key numeric columns. Your eyes catch encoding issues and nonsense that statistics miss.
- **Check heaping and clipping.** Spikes at 0, 100, round numbers or a max value often mean defaults, caps or manual entry.

### Time

- **Plot record counts per day/week first.** Gaps, sudden level shifts and partial final periods explain many "trends". Exclude incomplete periods from comparisons.
- **Watch for definition changes.** A new tracking version, a migrated system or a changed form field creates artificial breaks.
- **Use event time vs load time consciously.** Late-arriving data makes the most recent days look low.

### Relationships

- **Report the denominator.** A 40% conversion rate on 15 users is noise; show `n` next to every rate.
- **Segment before concluding.** An aggregate trend can reverse inside every segment (Simpson's paradox); check the main dimensions (country, platform, plan).
- **Correlation is a lead, not a finding.** Note candidate confounders for anything that looks causal.
- **Beware leakage-shaped features.** A feature that predicts the target almost perfectly is usually recorded after the outcome.

### Tooling (2026 defaults)

- pandas or Polars for in-memory work; DuckDB for SQL on local Parquet/CSV larger than memory.
- `ydata-profiling` or `skimpy` for a quick first pass — then do targeted analysis by hand; auto-reports are a starting point, not the deliverable.
- In a warehouse, push heavy aggregation to SQL and pull summarized results.

## Checklist

- [ ] Questions and audience written down.
- [ ] Grain stated and key uniqueness verified.
- [ ] Types corrected (dates, IDs, numerics stored as text).
- [ ] Missingness per column including disguised nulls.
- [ ] Distributions reviewed with quantiles and plots; log scale where skewed.
- [ ] Outliers and impossible values classified (error / extreme / separate population).
- [ ] Volume over time checked for gaps, breaks and partial periods.
- [ ] Joins checked for fan-out; totals reconciled to a trusted source.
- [ ] Every rate shown with its `n`; key segments checked.
- [ ] Cleaning steps in code with row counts logged.
- [ ] Write-up with findings, issues, open questions, next steps.

## Examples

### First-pass profile in pandas

```python
import pandas as pd

df = pd.read_parquet("orders.parquet")
print(df.shape, df.dtypes.value_counts().to_dict())
assert not df.duplicated(subset=["order_id", "line_no"]).any(), "grain broken"

disguised = {"", "N/A", "null", "-", "unknown"}
miss = (df.isna() | df.isin(disguised)).mean().sort_values(ascending=False)
print(miss[miss > 0].round(3))

num = df.select_dtypes("number")
print(num.quantile([0, .01, .25, .5, .75, .99, 1]).T)

for c in df.select_dtypes(["object", "category"]):
    vc = df[c].value_counts(dropna=False)
    print(c, "card=", vc.size, vc.head(5).to_dict())

df["order_date"] = pd.to_datetime(df["order_date"])
print(df.set_index("order_date").resample("W").size().tail(12))
```

### Write-up excerpt

> **Grain:** one row per order line (verified unique on `order_id, line_no`; 2.31M rows, Jan 2024–Nov 2026).
> **Quality issues:** (1) HIGH — 3.1% of rows have `unit_price = 0`, all from channel `b2b_import` since 2026-03; likely a pipeline default. (2) MEDIUM — `country` has 14 spellings of "United States". (3) LOW — last week is partial (data loaded through Wednesday).
> **Findings:** Revenue growth is driven by order count, not basket size (median basket flat at €42). Mobile conversion dropped in August only on Android 15 — coincides with app release 8.2.
> **Next steps:** confirm zero-price rows with the data engineering team before any revenue analysis; normalize country codes to ISO-3166.

## Anti-patterns

- ❌ Running an auto-profiler and sending the HTML as "the EDA" → ✅ targeted analysis answering stated questions, with a written summary.
- ❌ `df.dropna()` on the whole frame → ✅ handle missingness per column with a logged reason and row impact.
- ❌ Reporting means of skewed money/duration data → ✅ medians and percentiles, log-scale plots.
- ❌ Comparing a partial current month to full previous months → ✅ exclude or annualize partial periods explicitly.
- ❌ Trusting a join → ✅ assert row counts before and after; check for duplicated keys on the many side.
- ❌ Deleting outliers because they are inconvenient → ✅ classify them; keep legitimate extremes and explain the decision.

## Output format

Deliver: (1) the reproducible code (notebook or script) with comments at each decision; (2) a write-up with sections **Dataset & grain**, **Data-quality issues** (ranked HIGH/MEDIUM/LOW with row counts), **Key findings** (each with the number and `n` behind it), **Open questions**, **Recommended next steps**. Include only the 3–6 plots that support findings, each with a one-line takeaway caption.

## References

- John Tukey, "Exploratory Data Analysis"
- Hadley Wickham, "R for Data Science" (EDA and tidy data chapters)
- pandas, Polars and DuckDB official documentation

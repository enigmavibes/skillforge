---
name: estimation
description: Produce honest software and project estimates using decomposition, ranges with confidence levels, reference-class forecasting and throughput-based Monte Carlo forecasts, then communicate dates without false precision. Use when asked "how long will this take", sizing a backlog, forecasting a release date, or defending or challenging a deadline.
license: MIT
metadata:
  title: Estimation & Forecasting
  topic: estimation
  tags: estimation, forecasting, monte-carlo, planning, story-points, throughput, deadlines
  version: 1.0.0
  author: enigmavibes
---

# Estimation & Forecasting

Give stakeholders forecasts they can make decisions with: a range, a confidence level, the assumptions behind it, and what would change it. Single-number estimates are almost always wrong; the goal is to be *calibrated* — when you say 85% confident, you should hit it about 85% of the time.

## When to use

- "How long will this take?" for a feature, project, migration or task.
- Forecasting when a backlog or release will be done.
- Sizing work for prioritization (cost side of value/cost).
- Reviewing whether an imposed deadline is realistic.
- Re-forecasting a project that is slipping.

## When not to use

- Running the delivery process itself → use `agile-delivery`.
- Managing milestones, owners and risks around the forecast → use `project-management`.
- Prioritizing between initiatives → use `roadmapping` (it consumes these estimates).
- Financial budgeting or cost accounting → out of scope beyond converting effort to cost.

## Workflow

1. **Clarify what is being estimated.** Scope (what is in and out), definition of done (in production? documented? migrated?), who does the work, and the decision the estimate serves (go/no-go, staffing, a launch date). The decision determines the precision needed.
2. **Choose the method by data available.**
   - Historical throughput exists → probabilistic forecast (Monte Carlo on throughput).
   - Similar past projects exist → reference-class forecasting.
   - Neither → decomposition with three-point ranges.
   Use two methods when the stakes are high and compare.
3. **Decompose.** Break the work into pieces of ≤ 3 days each where possible. Things you cannot decompose are unknowns: list them explicitly, consider a spike.
4. **Estimate in ranges.** For each piece: optimistic, most likely, pessimistic (or a 90% confidence interval). Include the work people forget (see Best practices).
5. **Aggregate correctly.** Do not sum pessimistic values (too wide) or most-likely values (too narrow). Use PERT means and variances or a simulation.
6. **Apply the outside view.** Compare with how long similar work actually took. Adjust your inside-view number toward the reference class, usually upward.
7. **Convert effort to calendar time.** Account for focus factor (typically 50–70% of a day goes to planned project work), holidays, on-call, parallelization limits and dependencies.
8. **Communicate.** Give dates at 50% and 85% confidence, the key assumptions, the biggest risks, and when you will re-forecast.
9. **Re-forecast continuously.** Update as work completes; the cone of uncertainty narrows only if you feed it actuals.

## Best practices

### Ranges and confidence

- **Never give a single date without a confidence level.** "March 14" invites being held to it; "50% by March 14, 85% by April 4" invites a conversation about risk.
- **Use three-point estimates.** PERT mean = (O + 4M + P) ÷ 6; standard deviation ≈ (P − O) ÷ 6. Sum means; sum variances (σ²) and take the square root for the total σ.
- **Calibrate yourself.** Track estimate vs actual; most people's "90% intervals" contain the truth only 50–60% of the time. Widen until your hit rate matches.

### Decomposition

- **Include the forgotten work.** Code review, tests, CI fixes, migrations, feature flags, documentation, analytics, security review, accessibility, translations, deployment, bug fixing after launch, coordination meetings.
- **Estimate unknowns separately.** "Integrate with the legacy billing API (never touched)" gets a wide range or a time-boxed spike first; don't bury it inside a confident total.
- **Prefer relative sizing for backlogs.** Compare items with already-finished ones ("about like the CSV export") rather than estimating hours from scratch.

### Throughput-based forecasting

- **Count items, not points, when items are similarly sized.** After slicing to 1–3 day items, item counts forecast as well as points with less effort.
- **Run a Monte Carlo simulation.** Sample weekly throughput from the last 10–20 weeks of history, simulate thousands of futures until the remaining items are done, and read the 50th and 85th percentiles.
- **Account for scope growth.** Backlogs typically grow 10–30% after start (discovered work, splits). Add an explicit growth factor based on your history.

### Reference-class forecasting

- **Find 5–10 comparable past efforts** and their actual durations. Start from that distribution, then adjust modestly for genuine differences. The planning fallacy makes the inside view systematically optimistic.

### Communicating

- **Separate estimate, target and commitment.** Estimate = analysis; target = business desire; commitment = promise. Conflating them is the root of most deadline fights.
- **When the date is fixed, flex scope.** Present what can be done with 85% confidence by the date, and what is at risk.
- **Show the assumptions.** "Assumes 3 engineers full time from Feb 1 and API access by Feb 10." When an assumption breaks, the forecast changes — visibly and legitimately.

## Checklist

- [ ] Scope, definition of done and the decision being supported are written down.
- [ ] Method chosen based on available data (throughput, reference class, decomposition).
- [ ] Work decomposed; unknowns listed separately.
- [ ] Ranges (three-point or interval) rather than single numbers.
- [ ] Forgotten work (review, tests, deploy, docs, bugs) included.
- [ ] Aggregation done statistically, not by summing extremes.
- [ ] Effort converted to calendar time with focus factor and availability.
- [ ] Forecast stated at 50% and 85% with assumptions and top risks.
- [ ] Re-forecast date set.

## Examples

### Decomposition with PERT (days)

| Piece | O | M | P | Mean | σ |
|---|---|---|---|---|---|
| Export API endpoint | 1 | 2 | 4 | 2.2 | 0.5 |
| Background job + storage | 2 | 3 | 7 | 3.5 | 0.8 |
| UI + empty/error states | 2 | 3 | 5 | 3.2 | 0.5 |
| Legacy permissions check (unknown) | 1 | 3 | 10 | 3.8 | 1.5 |
| Tests, review, deploy, docs | 2 | 3 | 5 | 3.2 | 0.5 |
| **Total** | | | | **15.9** | **√(0.25+0.64+0.25+2.25+0.25) ≈ 1.9** |

Effort at 85% ≈ mean + 1σ ≈ 17.8 days. With one engineer at 60% focus: ≈ 30 working days ≈ 6 weeks. Statement: "About 5 weeks at 50% confidence, 6 weeks at 85%. Biggest uncertainty is the legacy permissions check — a 1-day spike this week would narrow the range."

### Throughput forecast

History: 14 weeks, throughput of 3–9 items/week (median 5). Remaining: 42 items + 20% expected growth ≈ 50. Monte Carlo (10,000 runs): 50% done by week 10, 85% by week 12. Communicate: "85% likely by April 18; we'll update every Monday."

## Anti-patterns

- ❌ "Two weeks" with no range → ✅ "50%: 2 weeks, 85%: 3½ weeks, assuming X".
- ❌ Estimating only coding time → ✅ include review, testing, deploy, docs, coordination and bugs.
- ❌ Padding secretly → ✅ explicit ranges and a visible buffer.
- ❌ Treating the estimate as a commitment after the scope changed → ✅ re-estimate on every material change.
- ❌ Converting story points to hours or comparing velocity across teams → ✅ forecast each team from its own throughput.
- ❌ Estimation poker for a 300-item backlog → ✅ slice to similar sizes and forecast by item count.
- ❌ Negotiating the estimate down → ✅ negotiate scope, staffing or date — not the arithmetic.

## Output format

Give: (1) what was estimated and assumptions, (2) the method used, (3) a breakdown table or forecast summary, (4) the result as a range — "50%: X, 85%: Y" — in calendar dates, (5) the top 3 risks or unknowns and how to reduce them, (6) when to re-forecast. Keep the headline to one sentence a stakeholder can repeat.

## References

- Steve McConnell, *Software Estimation: Demystifying the Black Art*
- Daniel Kahneman & Amos Tversky (planning fallacy); Bent Flyvbjerg, reference-class forecasting
- Daniel Vacanti, *When Will It Be Done?*
- Douglas Hubbard, *How to Measure Anything* (calibration)

---
name: ab-testing
description: Design, run and interpret online A/B tests with a clear hypothesis, a primary metric and guardrails, power and sample-size calculations, sound randomization, no peeking, and honest readouts. Use when planning an experiment, sizing a test, checking whether a result is significant, reviewing an experiment readout, or deciding whether to ship a variant.
license: MIT
metadata:
  title: A/B Testing
  topic: experimentation
  tags: ab-testing, experimentation, statistics, sample-size, product-analytics, conversion, causal-inference
  version: 1.0.0
  author: enigmavibes
---

# A/B Testing

Run experiments that produce trustworthy decisions. Fix the hypothesis, metric and sample size before launch, randomize correctly, verify the experiment is healthy, and read the results with effect sizes and intervals — not with a dashboard that turned green on day two.

## When to use

- Planning a product, pricing, UX, email or marketing experiment.
- Calculating sample size or runtime for a test.
- Reading out results and deciding ship / iterate / kill.
- Auditing an experiment that produced a surprising or too-good result.

## When not to use

- General questions about uncertainty or causality without an experiment → use `statistical-thinking`.
- Offline model or prompt evaluation → use `machine-learning-models` or `llm-evals`.
- Exploring metrics before forming a hypothesis → use `exploratory-data-analysis`.

## Workflow

1. **Write the hypothesis.** "Showing annual pricing first will increase paid conversion among new visitors because it anchors on a lower monthly equivalent." Change, population, expected direction, mechanism.
2. **Pick one primary metric (OEC)** tied to the decision, plus 2–5 secondary metrics and guardrails (revenue per user, latency, errors, unsubscribe rate, support contacts).
3. **Define the minimum detectable effect (MDE).** The smallest effect worth shipping, from business value — not the effect you hope for.
4. **Compute sample size and runtime.** From baseline rate/variance, MDE, α = 0.05, power = 0.8. Round runtime up to full weeks (at least 1–2 weekly cycles).
5. **Choose the randomization unit and allocation.** Usually the user (logged-in ID or stable device ID); 50/50 split. Ensure assignment is deterministic and sticky.
6. **Write the analysis plan before launch.** Metrics, segments of interest, test, stopping rule, decision rule. Store it with the experiment.
7. **Launch and monitor health, not results.** Check sample ratio mismatch (SRM), logging, guardrail breaches in the first 24–48 h.
8. **Analyze at the planned end.** Effect size with confidence interval for each metric, guardrails, pre-planned segments; apply variance reduction if planned.
9. **Decide and document.** Ship / don't ship / iterate, with the reasoning and learnings; archive the readout.

## Best practices

### Sizing

- **Rule of thumb for proportions:** n per arm ≈ 16 × p(1−p) / Δ², where Δ is the absolute MDE. Baseline 5%, MDE +0.5 pt → ≈ 30,400 users per arm.
- **Small MDEs are expensive.** Halving the MDE quadruples the sample. If the required runtime exceeds ~6–8 weeks, test a bolder change or a more sensitive metric.
- **Use CUPED / regression adjustment** with pre-experiment covariates to cut variance 20–50% for engaged-user metrics.

### Randomization and validity

- **Randomize at the level where interference stops.** Users for most UI tests; clusters (cities, sellers) for marketplaces or network effects.
- **Analyze at the randomization unit.** Per-session or per-pageview metrics with user randomization need the delta method or clustered errors.
- **Check SRM with a chi-square test** on assignment counts; p < 0.001 means the experiment is broken (bots, redirects, logging bugs) — do not interpret results.
- **Trigger analysis on exposed users** (those who actually reached the changed surface) to avoid dilution, consistently in both arms.
- **Run an A/A test** when setting up a new platform or metric to verify false-positive rates are ~5%.

### Peeking and stopping

- **Do not stop when the p-value first dips below 0.05.** Repeated looks with a fixed-horizon test inflate false positives from 5% to 20–30%.
- **If you need to monitor, use a sequential method** (group sequential with alpha spending, mSPRT / always-valid inference) declared in advance.
- **Run full weeks** to cover day-of-week effects; beware novelty and primacy effects — look at the effect over time.

### Interpretation

- **Report the effect and its interval,** relative and absolute: "+0.42 pt (95% CI +0.10 to +0.74), +6.1% relative".
- **Guardrails are vetoes.** A significant revenue win with a significant rise in refunds is not a win.
- **Correct for multiple metrics and segments.** Pre-registered primary metric decides; secondary and segment findings are hypotheses for the next test.
- **Beware Twyman's law:** any surprisingly large result is more likely a bug. Audit before celebrating.
- **Inconclusive ≠ no effect.** If the interval spans the MDE, the test was underpowered for that question.
- **Consider long-term effects.** Holdout groups or long-running cohorts for changes that may decay (novelty) or compound (retention).

## Checklist

- [ ] Hypothesis with mechanism and target population.
- [ ] One primary metric, secondary metrics, guardrails defined.
- [ ] MDE justified by business value; sample size and runtime computed.
- [ ] Randomization unit chosen; analysis unit matches it.
- [ ] Analysis plan and stopping rule recorded before launch.
- [ ] SRM and logging checked in the first 48 h.
- [ ] Runtime covers full weekly cycles; no early stop on peeking.
- [ ] Effects reported with intervals; guardrails checked.
- [ ] Multiple comparisons handled; segments labeled exploratory.
- [ ] Decision and learnings documented.

## Examples

### Sample size (Python)

```python
from statsmodels.stats.power import NormalIndPower
from statsmodels.stats.proportion import proportion_effectsize

baseline, mde_abs = 0.050, 0.005
es = proportion_effectsize(baseline + mde_abs, baseline)
n = NormalIndPower().solve_power(effect_size=es, alpha=0.05, power=0.8, ratio=1)
print(round(n))  # ≈ 31,200 users per arm
# With 9,000 eligible new visitors/day split 50/50 → ~7 days; run 14 to cover two weeks.
```

### SRM check

```python
from scipy.stats import chisquare
control, treatment = 50_812, 49_104
stat, p = chisquare([control, treatment])
print(p)  # 1e-7 → SRM: stop and debug assignment/logging before reading results
```

### Readout excerpt

> **Decision: ship.** Annual-first pricing raised paid conversion from 4.98% to 5.40% (+0.42 pt, 95% CI +0.10 to +0.74; n = 64,200 users, 14 days, SRM p = 0.41). Revenue per visitor +4.3% (CI −0.8 to +9.4, inconclusive). Guardrails: refund rate and support tickets flat. Effect stable across both weeks (no novelty decay). Mobile segment shows a larger lift (exploratory; retest before targeting).

## Anti-patterns

- ❌ "Let's run it and see what moves" → ✅ hypothesis, primary metric and MDE fixed before launch.
- ❌ Stopping on day 3 because it's significant → ✅ planned horizon or a pre-declared sequential test.
- ❌ Ignoring a 51/49 split on 100k users → ✅ SRM test; investigate before analysis.
- ❌ Randomizing by user, analyzing by pageview with naive standard errors → ✅ user-level analysis or delta method.
- ❌ Hunting segments until one wins → ✅ pre-planned segments, multiplicity correction, follow-up test.
- ❌ Shipping on conversion while revenue per user drops → ✅ guardrails with veto power.

## Output format

For a plan: hypothesis, population, randomization unit, metrics table (primary / secondary / guardrail with definitions), MDE, sample size and runtime with assumptions, stopping rule, decision rule. For a readout: decision first, then results table (control, treatment, absolute and relative effect, 95% CI, p-value) for each metric, health checks (SRM, exposure), caveats, and next experiment.

## References

- Kohavi, Tang & Xu, "Trustworthy Online Controlled Experiments"
- Deng et al., CUPED (Microsoft, 2013)
- Evan Miller's notes on sample size and sequential testing

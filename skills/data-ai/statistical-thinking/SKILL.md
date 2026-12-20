---
name: statistical-thinking
description: Reason rigorously about data with distributions, uncertainty and confidence intervals, effect sizes versus p-values, confounding and common statistical fallacies, and explain conclusions in plain language. Use when interpreting numbers, comparing groups, judging whether a difference is real, reviewing a study or analysis, or choosing a statistical test.
license: MIT
metadata:
  title: Statistical Thinking
  topic: statistics
  tags: statistics, uncertainty, confidence-intervals, hypothesis-testing, causality, effect-size, fallacies
  version: 1.0.0
  author: enigmavibes
---

# Statistical Thinking

Help the user draw conclusions the data actually supports. Quantify uncertainty, separate "statistically detectable" from "practically important", hunt for confounders and biases, and state results in plain language with their limits.

## When to use

- Deciding whether a difference between two groups, periods or variants is real.
- Choosing a test or a model for a comparison or relationship.
- Reviewing a report, paper, dashboard or claim that relies on numbers.
- Explaining p-values, confidence intervals, correlation vs causation to a non-statistician.
- Estimating how much data is needed to answer a question.

## When not to use

- Designing or reading out an online controlled experiment end-to-end → use `ab-testing`.
- First look at a new dataset → use `exploratory-data-analysis`.
- Predictive modeling and validation → use `machine-learning-models`.

## Workflow

1. **Restate the question as an estimand.** "What is the difference in 30-day retention between users who saw onboarding v2 and v1?" — a quantity, a population, a time frame.
2. **Understand how the data was generated.** Random sample, convenience sample, observational logs, experiment? Who is missing (survivorship, non-response)? This determines what can be concluded.
3. **Describe before testing.** Sample sizes, distributions, medians and spreads per group; plot the data.
4. **Estimate the effect with uncertainty.** Point estimate plus a confidence interval (or a posterior interval). Prefer intervals over bare p-values.
5. **Choose methods that match the data.** Skewed → medians, bootstrap or log transform; proportions → difference with Wilson/Newcombe intervals; counts → Poisson/negative binomial; repeated measures → paired or mixed models.
6. **Threaten the conclusion.** Confounders, selection bias, regression to the mean, multiple comparisons, measurement changes. Ask "what else would produce this pattern?"
7. **Judge practical significance.** Compare the interval to the smallest effect that would change a decision.
8. **Communicate.** Plain-language result, the interval, the main caveat, and what would increase confidence.

## Best practices

### Distributions and summaries

- **Look at the shape first.** Heavy tails (revenue, latency, session length) make means unstable; report median and p90/p99 alongside the mean.
- **Variation is the signal's background.** A metric that swings ±8% week to week cannot show a 3% change in one week.
- **Beware averages of ratios.** The mean of per-user conversion rates ≠ total conversions / total users. State which one you use.

### Uncertainty

- **Always attach an interval.** "Conversion rose 1.8 points (95% CI 0.4 to 3.2)" says more than "p = 0.01".
- **Standard error shrinks with √n.** Quadrupling the sample halves the uncertainty — use this to set expectations on data needs.
- **Bootstrap when formulas are awkward.** Resample units (users, not events) 2,000–10,000 times for medians, ratios and custom metrics.
- **Respect the unit of randomization/independence.** Events from the same user are correlated; analyzing events as independent understates uncertainty, often by 2–5×.

### Significance vs effect size

- **A p-value is the probability of data this extreme if there were no effect** — not the probability the hypothesis is true, and not the size of the effect.
- **With huge n, trivial effects become "significant".** With small n, important effects can be "not significant". Lead with the effect size and interval.
- **"Not significant" ≠ "no effect".** Report the interval; if it includes meaningful effects, the result is inconclusive.
- **Correct for multiple comparisons.** Testing 20 metrics at α = 0.05 yields ~1 false positive by chance; use Holm or Benjamini–Hochberg, and pre-register primary metrics.

### Causality and confounding

- **Correlation needs a causal story and a test of alternatives.** List confounders (things that influence both variables) before claiming cause.
- **Randomization is the gold standard.** Without it, use adjustment (regression with confounders), matching, difference-in-differences, regression discontinuity, or instrumental variables — each with stated assumptions.
- **Draw the DAG.** A quick causal diagram tells you what to control for and what not to (never control for a mediator or a collider).

### Common fallacies

- **Simpson's paradox:** aggregate trend reverses within subgroups — check key segments.
- **Regression to the mean:** extreme groups selected for treatment improve on their own.
- **Survivorship bias:** analyzing only those who remained (active users, surviving companies).
- **Base-rate neglect:** a 99%-accurate test for a 1-in-1,000 condition gives mostly false positives.
- **Garden of forking paths:** many analysis choices made after seeing the data inflate false discoveries.
- **Ecological fallacy:** group-level correlation applied to individuals.

## Checklist

- [ ] Question stated as an estimand (quantity, population, time frame).
- [ ] Data-generating process and sampling biases described.
- [ ] Distributions plotted; appropriate summary statistics chosen.
- [ ] Effect estimated with a confidence/credible interval.
- [ ] Unit of analysis matches unit of independence.
- [ ] Multiple comparisons handled or primary metric pre-specified.
- [ ] Confounders and alternative explanations considered.
- [ ] Practical significance judged against a decision threshold.
- [ ] Plain-language summary with the main caveat.

## Examples

### Interpreting a claim

> Claim: "Users who enable notifications retain 2× better, so we should force-enable notifications."

Analysis: this is observational. Engaged users are both more likely to enable notifications and to retain (confounding by engagement). Expected bias direction: overstated effect. Better evidence: randomize the default prompt (encouragement design) or compare users matched on prior-week activity. Until then, report "associated with" not "causes".

### Interval for a difference in proportions (Python)

```python
from statsmodels.stats.proportion import confint_proportions_2indep
x1, n1, x2, n2 = 1_340, 12_000, 1_210, 12_100
lo, hi = confint_proportions_2indep(x1, n1, x2, n2, method="newcomb")
print(f"diff = {x1/n1 - x2/n2:.4f}, 95% CI [{lo:.4f}, {hi:.4f}]")
# diff = 0.0117, 95% CI [0.0036, 0.0198] → +1.2 pts, plausibly +0.4 to +2.0
```

Plain language: "Variant A converts about 1.2 points better; the data is consistent with anything from +0.4 to +2.0 points. Even the low end clears our +0.3-point threshold, so the change is worth shipping."

## Anti-patterns

- ❌ "p = 0.06, so there is no effect" → ✅ report the interval and call it inconclusive if it spans meaningful values.
- ❌ Treating page views as independent observations when users were randomized → ✅ analyze per user or use clustered standard errors.
- ❌ Testing dozens of segments and reporting the one that "worked" → ✅ pre-specify, correct for multiplicity, label exploratory findings as such.
- ❌ Controlling for every available variable → ✅ use a causal diagram; avoid mediators and colliders.
- ❌ Reporting a mean for revenue per user without the distribution → ✅ median, mean, share of zeros, p99.
- ❌ Celebrating improvement in the worst-performing stores after an intervention → ✅ compare with untreated similar stores (regression to the mean).

## Output format

Lead with a one-sentence plain-language conclusion, then: estimate with interval, method used and why, key assumptions, threats to validity ranked by likely impact, and what additional data or design would settle it. Avoid jargon unless the user uses it; define any term you must use.

## References

- David Spiegelhalter, "The Art of Statistics"
- Gelman, Hill & Vehtari, "Regression and Other Stories"
- Judea Pearl & Dana Mackenzie, "The Book of Why"
- American Statistical Association statement on p-values (2016)

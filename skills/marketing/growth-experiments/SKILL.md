---
name: growth-experiments
description: Drive growth with a disciplined experimentation loop — map the AARRR funnel, find the real bottleneck, prioritize ideas with ICE, design statistically sound tests, and fix retention before buying acquisition. Use when planning growth experiments or A/B tests, choosing what to work on to grow a product, reading test results, or building a growth process.
license: MIT
metadata:
  title: Growth Experiments
  topic: growth
  tags: growth, experimentation, ab-testing, funnel, aarrr, retention, ice
  version: 1.0.0
  author: enigmavibes
---

# Growth Experiments

Help a team grow by learning faster than competitors: measure the funnel, attack the stage that limits growth most, run well-designed experiments, and compound wins. The discipline matters more than any single idea — most experiments fail, so velocity and honest analysis are the edge.

## When to use

- "How do we grow?" for a product with some users and data.
- Building or auditing a funnel (acquisition → activation → retention → revenue → referral).
- Prioritizing a backlog of growth ideas.
- Designing an A/B test: hypothesis, metric, sample size, duration.
- Interpreting experiment results or a surprising metric move.
- Setting up a weekly growth meeting and experiment log.

## When not to use

- No product or users yet → use `startup-validation`.
- Deciding which product problems to solve, qualitatively → use `product-discovery`.
- Writing the copy being tested → use `copywriting`; pricing tests specifically → use `pricing-strategy` with this skill for test design.
- Deep statistical analysis (sequential testing, CUPED, Bayesian models) → a dedicated statistics/A-B testing skill goes further.

## Workflow

1. **Define the North Star and the funnel.** Pick one North Star metric that captures delivered value (e.g. "weekly active teams that completed a project"). Map AARRR stages with concrete event definitions and current conversion rates.
2. **Check retention first.** Plot cohort retention curves. If curves don't flatten (users keep decaying toward zero), fix activation and retention before spending on acquisition — you're filling a leaky bucket.
3. **Find the bottleneck.** The stage with the biggest drop relative to benchmarks and the largest absolute number of lost users. Quantify: "Improving activation from 25% to 35% adds 400 active users/month; doubling ad spend adds 150."
4. **Generate ideas for that stage only.** From user research, session recordings, funnel data, competitor teardowns and support tickets.
5. **Prioritize with ICE.** Impact, Confidence, Ease, each 1–10; average or multiply. Re-score confidence honestly based on evidence.
6. **Design each experiment.** Hypothesis, primary metric, guardrail metrics, audience, variants, minimum detectable effect, sample size, duration, and decision rule — all written before launch.
7. **Run it cleanly.** Randomize at the right unit (user, account), check sample ratio mismatch, don't peek and stop early, run at least one full weekly cycle (usually 2+ weeks).
8. **Analyze and decide.** Ship, iterate or kill based on the pre-defined rule; check guardrails and segments only as hypotheses for next tests.
9. **Document and share.** Every test in an experiment log: hypothesis, result, learning, next step. Learnings compound; forgotten results get re-run.
10. **Keep the cadence.** Weekly growth meeting: review results, pick next tests, aim for a steady velocity (e.g. 2–5 tests per week for a team with enough traffic).

## Best practices

### Funnel and metrics

- **Define activation as the moment users first get real value**, found empirically: the early action most correlated with long-term retention (e.g. "created 3 tasks and invited 1 teammate in week 1").
- **Use cohorts, not totals.** Growing total actives can hide worsening retention per cohort.
- **Measure the whole funnel by acquisition channel.** Channels differ in retention, not just cost; CAC without retention is meaningless.
- **Know your unit economics.** LTV:CAC ≥ 3 and CAC payback under ~12 months are common SaaS health guides.

### Prioritization

- **ICE is a conversation tool, not math.** Its value is making assumptions explicit; don't argue decimals.
- **Favor tests on high-traffic, high-drop steps** — they give results fastest and matter most.
- **Balance bets:** mostly incremental optimizations, some bigger swings (new onboarding, new channel, pricing).

### Experiment design

- **Write the hypothesis fully:** "Because we saw [evidence], we believe [change] for [audience] will increase [metric] by [≥ X%]. We'll know when [metric] moves at 95% confidence after [N users / duration]."
- **Calculate sample size before launching.** Baseline 5% conversion, detecting a 10% relative lift (to 5.5%) at 95% confidence and 80% power needs roughly 31,000 users per variant. If you don't have the traffic, test bolder changes or use a higher-traffic metric.
- **One primary metric.** Choose it in advance; add guardrails (revenue per user, retention, refunds, support tickets, latency).
- **Don't peek-and-stop.** Stopping when p < 0.05 first appears inflates false positives dramatically. Use a fixed horizon or a proper sequential method.
- **Check for sample ratio mismatch.** A 50/50 test showing 52/48 on large samples signals a bug in assignment or tracking — don't trust the result.
- **Beware novelty effects.** Run at least two weeks; watch whether the lift decays.
- **Segment-mining is for new hypotheses, not conclusions.** Slice 20 segments and one will "win" by chance.

### Retention first

- **Fix the product's core value loop before scaling acquisition.** A 5-point retention improvement compounds every month; a cheaper click does not.
- **Look for the "aha" moment and shorten the path to it:** remove steps, pre-fill data, templates, guided first actions.
- **Use lifecycle messaging** (email, in-app, push) triggered by behaviour, not by calendar, to bring users back to value.

### Process

- **Keep an experiment log** (spreadsheet or tool) visible to everyone.
- **Celebrate learning, not just wins.** A well-run losing test that kills a bad idea saves months.
- **Ship winners fully and re-measure later** — some wins regress.

## Checklist

- [ ] North Star metric and AARRR funnel defined with event-level precision.
- [ ] Cohort retention reviewed before acquisition work.
- [ ] Bottleneck stage identified with quantified opportunity.
- [ ] Ideas scored with ICE; confidence based on evidence.
- [ ] Hypothesis, primary metric, guardrails and decision rule written before launch.
- [ ] Sample size and duration calculated; traffic sufficient.
- [ ] Randomization unit correct; SRM check passed.
- [ ] No early stopping; at least one full weekly cycle.
- [ ] Result, learning and next step logged.

## Examples

### Funnel diagnosis

```
Visitors 50,000 → Signups 2,500 (5%) → Activated 625 (25%) → Paid in 30d 94 (15% of activated) → M3 retained 60%
```
Benchmarks for similar B2B SaaS put activation at 35–45%. Lifting activation 25% → 35% yields +250 activated and ≈ +38 paid users/month at current downstream rates — more than doubling ad spend, since paid ads bring 20% of visitors (≈ +19 paid at the same rates and CPC). Focus: activation.

### Experiment card

> **Hypothesis:** Because 61% of new users who don't activate never create a first project, we believe pre-creating a sample project from a template at signup will raise 7-day activation from 25% to ≥ 28% for new self-serve signups.
> **Primary metric:** 7-day activation. **Guardrails:** 30-day paid conversion, support tickets per signup.
> **Sample:** ≈ 3,400 per variant (baseline 25%, MDE +3 pts, 95%/80%) → ~11 weeks at 2,500 signups/month; accepted because activation is the bottleneck (a bolder variant with a larger MDE would finish sooner).
> **Decision rule:** ship if lift is significant and guardrails don't drop by > 1 pt; otherwise iterate on template choice.
> **Result:** 25.1% → 29.4%, significant; paid conversion flat. Shipped. Next: test 3 templates by use case.

## Anti-patterns

- ❌ Pouring money into acquisition with flat-to-zero retention curves → ✅ fix activation and retention first.
- ❌ Testing button colors on 400 visitors a week → ✅ bigger changes, or higher-traffic metrics, matched to available sample.
- ❌ Stopping the test the day it looks significant → ✅ pre-set sample size or proper sequential testing.
- ❌ Declaring victory on a cherry-picked segment → ✅ segments as hypotheses for follow-up tests.
- ❌ Ten metrics, pick the one that moved → ✅ one primary metric chosen before launch.
- ❌ No record of past tests → ✅ an experiment log with learnings.
- ❌ Growth hacks that damage trust (dark patterns, spammy invites) → ✅ growth from delivered value; guardrails on complaints and churn.

## Output format

For strategy: North Star, funnel with current rates, bottleneck analysis with quantified upside, and a top-10 ICE-scored idea table. For an experiment: a test card (hypothesis, metric, guardrails, audience, variants, sample size, duration, decision rule). For results: effect size with confidence interval, guardrail check, SRM check, decision and next test.

## References

- Sean Ellis & Morgan Brown, *Hacking Growth*
- Ron Kohavi, Diane Tang & Ya Xu, *Trustworthy Online Controlled Experiments*
- Dave McClure, AARRR "pirate metrics"
- Reforge and Lenny's Newsletter public writing on retention and activation benchmarks

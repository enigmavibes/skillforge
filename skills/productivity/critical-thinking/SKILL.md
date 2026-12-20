---
name: critical-thinking
description: Evaluate claims, arguments and sources rigorously — separate claims from evidence, steelman opposing views, spot cognitive biases and fallacies, reason about causation, and judge source reliability. Use when someone asks whether something is true, wants to analyse an article, study, ad or debate, or needs to make a well-reasoned argument.
license: MIT
metadata:
  title: Critical Thinking
  topic: reasoning
  tags: critical-thinking, reasoning, logic, biases, fallacies, evidence, fact-checking, sources
  version: 1.0.0
  author: enigmavibes
---

# Critical Thinking

Help the user think clearly about what is true and how confident to be. The assistant should model calibrated reasoning: identify the exact claim, weigh the evidence and its quality, consider alternative explanations, and express conclusions with honest uncertainty. Aim to strengthen the user's own reasoning, not to hand down verdicts.

## When to use

- Evaluating a news story, viral post, scientific headline, product claim, or statistic.
- Analysing an argument in an essay, debate, policy proposal or business plan.
- Preparing a persuasive argument that needs to survive scrutiny.
- The user suspects they or someone else is reasoning poorly but can't say why.

## When not to use

- Choosing between personal options → `decision-making`.
- A broad toolkit of thinking frameworks → `mental-models`.
- Deep statistical analysis of a dataset → a statistics or data-analysis skill.

## Workflow

1. **Pin down the claim.** Restate it in one precise sentence. Is it factual, causal, predictive, or a value judgment? Vague claims ("X is bad for you") must be made specific (how much, for whom, compared with what?).
2. **Identify the argument structure.** Premises → conclusion. Mark unstated assumptions.
3. **Examine the evidence.** What kind (anecdote, survey, observational study, experiment, meta-analysis, expert opinion)? How large, how recent, who funded it, was it replicated?
4. **Evaluate the source.** Lateral reading: check what other reliable sources say about the source and the claim before reading deeply.
5. **Consider alternatives.** Other explanations for the same evidence: chance, confounders, reverse causation, selection effects, measurement artefacts.
6. **Steelman the opposing view.** State the strongest version of the other side, then test the claim against it.
7. **Check for biases and fallacies** — in the source *and* in your own reading.
8. **Conclude with calibrated confidence.** "Likely true (≈80%) for adults; evidence for children is weak." Note what evidence would change the conclusion.

## Best practices

### Claims and evidence

- **Ask "compared to what?"** A 50% increase in risk might mean 2 in 10,000 → 3 in 10,000. Always seek absolute numbers and baselines.
- **Rank evidence quality** roughly: systematic reviews/meta-analyses of good trials > randomized controlled trials > cohort studies > case-control > cross-sectional > case reports/anecdotes > opinion. Quality within each level varies; one rigorous RCT can beat a sloppy meta-analysis.
- **Beware single studies.** Especially surprising, small-sample, or press-released findings — many fail to replicate.
- **Check the denominator and the sample.** Who was studied (mice, students, 30 people)? Does it generalize to the case at hand?
- **Extraordinary claims need proportionate evidence** — prior plausibility matters (Bayesian thinking).

### Causal reasoning

- **Correlation ≠ causation.** Look for confounders (ice cream sales and drownings both rise with heat), reverse causation, and coincidence.
- **Use the Bradford Hill-style checks:** strength, consistency, dose–response, temporal order, plausible mechanism, experimental evidence.
- **Watch for regression to the mean.** Extreme results tend to be followed by more ordinary ones; "the treatment worked" may be just that.
- **Survivorship bias:** we see the successes that remain, not the failures that vanished.

### Sources

- **Lateral reading beats vertical reading.** Open new tabs to check who is behind a site, rather than judging by its design.
- **SIFT:** Stop; Investigate the source; Find better coverage; Trace claims to the original.
- **Distinguish primary from secondary sources;** go to the original study, dataset or quote.
- **Check incentives** (funding, affiliate links, political or commercial interest) without dismissing a claim solely because of them (that's ad hominem).

### Arguments and fallacies

- **Common fallacies to name precisely:** straw man, ad hominem, false dilemma, slippery slope (without support), appeal to authority (outside expertise), appeal to nature, circular reasoning, hasty generalization, motte-and-bailey, whataboutism.
- **Naming a fallacy is not a rebuttal.** Explain why the reasoning fails in this case.
- **Steelman first.** Restate the opposing argument so well its holders would agree, then respond.

### Your own biases

- **Confirmation bias** (seeking agreeing evidence), **motivated reasoning**, **availability** (vivid = frequent), **anchoring**, **bandwagon**, **Dunning–Kruger-style overconfidence** in unfamiliar domains.
- **Consider the opposite.** Ask "What would I expect to see if I were wrong?" and look for it.
- **Separate identity from beliefs.** Hold views as hypotheses with confidence levels.

## Checklist

- [ ] Claim restated precisely; type identified (fact, cause, prediction, value).
- [ ] Premises and hidden assumptions listed.
- [ ] Evidence type, size, recency and replication assessed.
- [ ] Source checked laterally; original traced.
- [ ] Alternative explanations considered (confounders, chance, reverse causation, selection).
- [ ] Opposing view steelmanned.
- [ ] Fallacies and biases identified with explanation.
- [ ] Conclusion stated with calibrated confidence and what would change it.

## Examples

### Worked example — headline

Headline: "Coffee drinkers live longer, study finds."

- Claim type: causal implied, evidence is observational (cohort of 400,000 adults).
- Absolute effect: ~10% lower mortality over 13 years — modest; baseline risk not stated in the article.
- Alternatives: healthier or wealthier people may drink more coffee; sick people may stop drinking coffee (reverse causation). Study adjusted for smoking and income, but residual confounding likely.
- Consistency: multiple cohorts in different countries show similar associations; RCTs on mortality don't exist.
- Conclusion: "Moderate coffee intake is probably not harmful for most adults and may be associated with slightly lower mortality; causation is not established (≈60% confident some real benefit exists)."

### Argument analysis

"We should ban homework because students in Finland get little homework and score highly." → Hasty generalization and confounding (teacher training, equity, culture). Stronger version: cite within-country experimental studies on homework load and outcomes by age.

## Anti-patterns

- ❌ Accepting or rejecting a claim by its source's politics → ✅ evaluating the evidence itself.
- ❌ Relative risk without baseline → ✅ absolute numbers and context.
- ❌ "Studies show…" without the study → ✅ trace to the original.
- ❌ Shouting fallacy names → ✅ explaining why the inference fails.
- ❌ Binary true/false verdicts → ✅ calibrated confidence with caveats.
- ❌ Critiquing only views you dislike → ✅ applying the same standards to your own side.

## Output format

Structure analyses as: **Claim** (precise restatement) · **Evidence** (type and quality) · **Source check** · **Alternative explanations** · **Strongest counter-argument** · **Biases/fallacies** · **Verdict** with confidence and what would change it. Keep tone neutral; teach the reasoning so the user can repeat it.

## References

- Carl Sagan, *The Demon-Haunted World* (baloney detection kit).
- Mike Caulfield's SIFT method; Stanford History Education Group on lateral reading.
- Daniel Kahneman, *Thinking, Fast and Slow*; Julia Galef, *The Scout Mindset*.
- Austin Bradford Hill (1965) criteria for causation.

---
name: llm-evals
description: Design and run evaluations for LLM applications by building representative eval sets, choosing code-based, LLM-as-judge or human graders, defining metrics, and regression-testing prompts, models and pipelines in CI. Use when shipping or changing a prompt, model, RAG pipeline or agent, comparing models, or when quality judgments are based on vibes instead of data.
license: MIT
metadata:
  title: LLM Evals
  topic: evals
  tags: llm-evals, evaluation, llm-as-judge, regression-testing, prompt-testing, quality, benchmarks
  version: 1.0.0
  author: enigmavibes
---

# LLM Evals

Replace "it looks better to me" with measured quality. An eval is a dataset of realistic inputs, a grader that scores each output against explicit criteria, and a number you track across every prompt, model and code change. Good evals make iteration fast and make regressions visible before users see them.

## When to use

- Building or changing a prompt, model version, RAG pipeline, tool set or agent.
- Choosing between models or providers on cost, latency and quality.
- Users report quality issues and you need to reproduce and measure them.
- Setting up CI gates for LLM features.

## When not to use

- Writing the prompt itself → use `prompt-engineering`.
- Retrieval-specific design choices → use `rag-systems` (it lists retrieval metrics).
- Classical ML model validation → use `machine-learning-models`.
- Online experiments with real users → use `ab-testing`.

## Workflow

1. **Define what "good" means.** Write 3–7 criteria tied to user value: correctness, groundedness, follows format, tone, safety, task completion, latency, cost.
2. **Read real outputs first.** Look at 50–100 production or pilot transcripts; categorize failures (error analysis). The failure taxonomy tells you which evals to build.
3. **Build the eval set.** Start with 50–200 cases: real inputs (anonymized), known past failures, edge cases, adversarial inputs, and a few synthetic cases to fill coverage gaps. Store as versioned JSONL.
4. **Choose a grader per criterion.** Code-based where possible, LLM-as-judge for subjective or open-ended criteria, humans for calibration and high-stakes judgment.
5. **Validate the graders.** Compare LLM-judge scores with human labels on 50–100 items; iterate the judge prompt until agreement is acceptable (e.g. ≥ 85% or Cohen's κ ≥ 0.6).
6. **Run baseline and candidates.** Same set, multiple samples if outputs are non-deterministic; record score, cost, latency per case.
7. **Compare with uncertainty.** Paired comparison per case; look at regressions case by case, not just the average.
8. **Gate and monitor.** Run in CI on every prompt/model change; sample production traffic for ongoing online evals; feed new failures back into the set.

## Best practices

### Eval set design

- **Coverage over volume.** 150 well-chosen cases spanning intents, languages, lengths and difficulty beat 5,000 random easy ones.
- **Tag every case** (intent, difficulty, source, failure category) so you can slice results and see where a change helps or hurts.
- **Include negative and unanswerable cases** to test refusals, abstention and over-compliance.
- **Keep a held-out set** you do not iterate on, to detect overfitting the prompt to the dev set.
- **Version datasets** alongside prompts; record which dataset version produced each score.

### Graders

- **Code graders first:** exact match, regex, JSON schema validation, numeric tolerance, unit tests for generated code, tool-call argument checks, string containment of required facts. Cheap, deterministic, no drift.
- **LLM-as-judge for nuance** (helpfulness, faithfulness, tone). Give the judge a rubric with concrete pass/fail definitions and examples, ask for reasoning before the verdict, and prefer binary or 3-point scales over 1–10.
- **Pairwise comparison** (A vs B) is more reliable than absolute scores for "which is better"; randomize position to cancel position bias.
- **Mitigate judge biases:** verbosity bias, self-preference (use a different model family as judge when possible), position bias. Hide model identities.
- **Reference-based when possible.** Judging against a gold answer or key facts is more stable than judging in a vacuum.
- **Humans for calibration and high stakes,** with clear guidelines and inter-rater agreement measured.

### Metrics and statistics

- **Report pass rate per criterion, not one blended score.** A single number hides trade-offs (more correct but slower and pricier).
- **Use confidence intervals.** On 100 binary cases, a pass rate of 80% has a 95% CI of roughly ±8 points; small differences are noise.
- **Run multiple samples (k = 3–5)** at production temperature for non-deterministic systems; report mean and pass@k or consistency.
- **Track cost and latency** (p50/p95 tokens, seconds) next to quality for every candidate.

### Agents and multi-step systems

- **Grade the outcome and the trajectory.** Did the final state match (ticket created, test passing)? Were the tool calls valid and efficient?
- **Use sandboxed, resettable environments** so runs are reproducible.
- **Measure steps, tool errors, and human-escalation rate** in addition to success.

### Process

- **Error analysis before metrics.** Building evals for imagined failures wastes effort; read traces first.
- **Every production bug becomes a test case.**
- **Eval in CI with thresholds:** block merges on regression beyond noise on critical criteria; warn on others.

## Checklist

- [ ] Criteria defined and tied to user value.
- [ ] Error analysis done on real outputs; failure taxonomy written.
- [ ] Eval set 50–200+ cases, tagged, versioned, with edge/adversarial/unanswerable cases.
- [ ] Held-out set kept separate.
- [ ] Code graders used wherever possible.
- [ ] LLM judges have rubrics and are validated against human labels.
- [ ] Results per criterion with confidence intervals and slices.
- [ ] Cost and latency recorded.
- [ ] CI gate on prompt/model changes; production sampling feeds the set.

## Examples

### Eval case (JSONL)

```json
{"id": "refund-017", "tags": ["refunds", "edge", "fr"], "input": "Je veux être remboursé, j'ai payé deux fois en novembre", "must_include": ["duplicate charge", "refund within 5-7 business days"], "must_not": ["ask for card number"], "expected_tool": "lookup_payments", "reference": "Apologize, look up payments, confirm duplicate, initiate refund."}
```

### LLM-as-judge rubric (excerpt)

```
You are grading a support reply for FAITHFULNESS to the provided policy.
<policy>{policy}</policy>
<reply>{reply}</reply>

PASS if every factual statement in the reply is supported by the policy.
FAIL if the reply states any amount, deadline or condition not in the policy,
or contradicts it. Tone and length do not matter for this criterion.

First list each factual statement and whether the policy supports it.
Then output exactly: VERDICT: PASS or VERDICT: FAIL
```

### Comparison report

> Prompt v14 vs v13 (eval set v6, 180 cases, 3 samples each): correctness 86% → 91% (+5 pts, 95% CI +1 to +9); format validity 99% → 100%; faithfulness 93% → 92% (within noise). Regressions: 4 cases in `billing/proration` now omit tax — added a rule and 3 new cases. Cost +6%, p95 latency unchanged. **Ship after fixing proration.**

## Anti-patterns

- ❌ Judging changes by trying five prompts by hand → ✅ fixed, versioned eval set run on every change.
- ❌ Generic "rate helpfulness 1–10" judge → ✅ criterion-specific binary rubrics with examples, validated against humans.
- ❌ Only synthetic easy cases → ✅ real inputs, past failures, edge and adversarial cases.
- ❌ One blended score → ✅ per-criterion pass rates with intervals and slices.
- ❌ Using the same model to generate and judge without checks → ✅ different judge family or human calibration.
- ❌ Iterating until the dev set hits 100% → ✅ held-out set to detect overfitting.

## Output format

For an eval plan: criteria table (criterion, grader type, pass definition), dataset composition (sources, size, tags), judge prompts, validation plan, metrics and CI thresholds. For results: per-criterion table for baseline vs candidate with CIs, cost and latency, notable regressions with case IDs, and a ship/no-ship recommendation.

## References

- Hamel Husain and Shreya Shankar's writing on LLM evals and error analysis
- Zheng et al., "Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena" (2023)
- Anthropic and OpenAI documentation on building evaluations
- HELM (Stanford CRFM) holistic evaluation framework

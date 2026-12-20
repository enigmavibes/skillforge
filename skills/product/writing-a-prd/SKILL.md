---
name: writing-a-prd
description: Write product requirements documents that make the problem, evidence, success metrics, scope, non-goals, flows, edge cases and risks explicit so a team can build the right thing. Use when drafting, reviewing or tightening a PRD, feature spec, one-pager or requirements doc before engineering starts.
license: MIT
metadata:
  title: Writing a PRD
  topic: prd
  tags: prd, product-management, requirements, specs, product, planning
  version: 1.0.0
  author: enigmavibes
---

# Writing a PRD

Produce a PRD that a designer, an engineer and an executive can each read in under ten minutes and come away agreeing on *why* this is worth building, *what done looks like*, and *what is deliberately out*. A PRD is a decision tool, not a contract: it should shrink ambiguity, surface risks early, and be short enough that people actually read it.

## When to use

- Drafting a new PRD, feature spec, product brief or "one-pager" from notes, a Slack thread or an idea.
- Reviewing an existing PRD for gaps (no metric, no non-goals, solution-first framing, missing edge cases).
- Converting a stakeholder request ("we need X") into a problem statement the team can challenge.
- Preparing a spec for kickoff, design review or a go/no-go meeting.

## When not to use

- Deciding *whether* the problem is worth solving at all → use `product-discovery` first.
- Validating a brand-new business idea with no product yet → use `startup-validation`.
- Sequencing many initiatives across quarters → use `roadmapping`.
- Breaking the agreed scope into a delivery plan and dates → use `agile-delivery`, `estimation` or `project-management`.
- Pure technical design (APIs, schemas, infra) → that belongs in an engineering design doc linked from the PRD.

## Workflow

1. **Collect inputs before writing.** Ask for: who the user is, the trigger for this work, any data (support tickets, funnel numbers, interview quotes), deadlines, constraints, and who decides. If evidence is missing, say so in the doc instead of inventing it.
2. **Write the problem statement first, solution-free.** One paragraph: who is struggling, with what, how often, and what it costs them or the business. If you cannot write it without naming a feature, the problem is not understood yet.
3. **Attach evidence.** Quantitative (e.g. "38% of trials never invite a teammate") and qualitative (2–3 short paraphrased quotes, with source and count). Label assumptions as assumptions.
4. **Define goals and success metrics.** One primary metric with baseline, target and time window; 1–3 guardrail metrics that must not regress. Add the leading indicator you can read within two weeks of launch.
5. **Draw the scope line.** In scope (must-have for v1), explicitly out of scope (non-goals), and "later" candidates. Non-goals are as important as goals — they stop scope creep.
6. **Describe the user flows.** Happy path as numbered steps from trigger to outcome; then the states each screen or step can be in (empty, loading, error, partial, permission-denied).
7. **Enumerate edge cases and requirements.** Write requirements as testable statements with priority (P0/P1/P2). Cover limits, concurrency, permissions, localization, accessibility, data migration, and what happens to existing users.
8. **List risks and open questions.** Each risk with likelihood, impact and mitigation; each open question with an owner and a "decide by" date.
9. **Add rollout and measurement.** Feature flag, beta cohort, launch criteria, kill criteria, and where the dashboard will live.
10. **Review for length and clarity.** Cut anything that does not change a decision. Target 2–5 pages for a feature; link out to research, designs and tech docs.

## Best practices

### Problem and evidence

- **Separate observation from interpretation.** "Users abandon at step 3" is an observation; "step 3 is confusing" is a hypothesis — mark it as one.
- **Quantify the size of the problem.** How many users, how often, how much revenue or time. A problem affecting 2% of weekly actives needs a stronger argument than one affecting 40%.
- **State why now.** Competitive pressure, a contract, a regulatory date, or a dependency unlocking it. Without a "why now", the PRD will lose prioritization fights.

### Goals and metrics

- **One primary metric, not five.** Multiple co-equal metrics guarantee an ambiguous outcome. Pick the one that best proves the problem is solved.
- **Always include a baseline.** "Increase activation" is not a goal; "raise 7-day activation from 31% to 36% within 60 days of GA" is.
- **Add guardrails.** E.g. support tickets per 1,000 users, p95 latency, unsubscribe rate. Teams optimise what they measure; guardrails stop collateral damage.
- **Distinguish output from outcome.** "Ship bulk import" is an output; "reduce time-to-first-project from 3 days to 1 day" is the outcome it serves.

### Scope

- **Write non-goals as sentences someone might actually request.** "We will not support CSV files above 50 MB in v1" is useful; "Not building everything" is not.
- **Use MoSCoW or P0/P1/P2 and keep P0 brutally small.** If cutting a P0 item would not make v1 pointless, it is not a P0.
- **Specify what does NOT change.** Existing behaviour that must stay identical is a common source of surprise regressions.

### Requirements and edge cases

- **Make each requirement testable.** "Fast" → "results render in under 1 s at p95 for lists of up to 5,000 items".
- **Walk the state matrix.** For every step: first-time user, power user, no permissions, offline/slow network, empty data, huge data, error from a dependency.
- **Do not prescribe UI pixel-by-pixel.** Describe the job and constraints; link the design file. The PRD owns *what* and *why*, design and engineering own *how*.

### Collaboration

- **Write it with the trio.** Draft with the designer and tech lead, not for them. Engineers find edge cases and cheaper alternatives faster than anyone.
- **Keep a decision log at the bottom.** Date, decision, who decided, why. It stops the same debate from recurring.
- **Version it and mark status.** Draft → In review → Approved → Shipped. Stale PRDs are worse than none.

## Checklist

- [ ] Problem statement contains no solution and names a specific user.
- [ ] Evidence included, with sources; assumptions labeled.
- [ ] "Why now" stated.
- [ ] One primary metric with baseline, target and time window; 1–3 guardrails.
- [ ] In-scope list, explicit non-goals, and "later" list.
- [ ] Happy-path flow plus states (empty, loading, error, permission).
- [ ] Requirements are testable and prioritized (P0/P1/P2).
- [ ] Edge cases cover limits, permissions, migration, accessibility, localization.
- [ ] Risks with mitigations; open questions with owners and dates.
- [ ] Rollout plan, launch criteria and kill criteria defined.
- [ ] Readable in under ten minutes; detail linked, not pasted.

## Examples

### Before (solution-first, untestable)

> **Feature: Team invites revamp.** We need a better invite flow with a nicer modal, Slack integration, bulk invites and reminders. This will improve engagement. Launch next quarter.

### After (problem-first, measurable)

> **Problem.** New workspace owners on the Team plan rarely bring colleagues in: 38% of trials created in Q3 never invited anyone, and trials with zero invites convert at 4% vs 19% with ≥2 invites (billing data, n = 12,400). In 9 of 14 interviews owners said they "didn't know who should get access yet" or "had to ask IT for emails".
>
> **Why now.** Trial-to-paid is the Q1 company goal; invites are the strongest correlate we have.
>
> **Goal.** Raise the share of trials with ≥2 invites in the first 7 days from 41% to 50% by end of Q1. **Guardrails:** spam-report rate on invite emails stays < 0.1%; invite-related tickets do not increase.
>
> **In scope (P0).** Invite by shareable link with domain restriction; invite prompt after first project is created. **P1.** Paste a list of emails. **Non-goals.** No Slack/Teams directory sync in v1; no changes to roles and permissions; no reminder emails (tested separately).
>
> **Open question.** Should link invites default to "member" or "viewer"? Owner: PM + security lead, decide by Jan 15.

## Anti-patterns

- ❌ Starting with the solution ("Add a dashboard") → ✅ start with who struggles, with what, and the evidence.
- ❌ "Improve engagement" as the goal → ✅ a named metric, baseline, target and date.
- ❌ No non-goals → ✅ explicit list of tempting things you are not doing in v1.
- ❌ 25-page PRD nobody reads → ✅ 2–5 pages, with research and designs linked.
- ❌ Requirements like "intuitive" or "robust" → ✅ testable statements with numbers.
- ❌ PRD written alone and "handed off" → ✅ co-written with design and engineering, reviewed together.
- ❌ Open questions without owners → ✅ every question has an owner and a decide-by date.
- ❌ No kill criteria → ✅ say upfront what result would make you roll back or stop.

## Output format

Deliver the PRD in Markdown with these headings: Summary (3 lines) · Problem · Evidence · Why now · Goals & metrics · Scope (In / Non-goals / Later) · User flows & states · Requirements (table: ID, requirement, priority, acceptance criteria) · Edge cases · Risks (table: risk, likelihood, impact, mitigation) · Open questions (owner, date) · Rollout & measurement · Decision log. When reviewing an existing PRD, return a prioritized list of gaps (blocking → important → polish), each with a concrete rewrite.

## References

- Marty Cagan, *Inspired* (product specs and the product trio)
- Teresa Torres, *Continuous Discovery Habits*
- Amazon "Working Backwards" PR/FAQ practice
- Intercom and Atlassian public guidance on product requirement docs

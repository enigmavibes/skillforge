---
name: leading-a-team
description: Lead a team effectively by giving direction and context, delegating at the right level, setting clear standards, making and communicating decisions, and monitoring team health. Use when becoming a manager or tech lead, setting team goals, deciding what to delegate, fixing slow decisions, low ownership or morale, or planning a new team's first 90 days.
license: MIT
metadata:
  title: Leading a Team
  topic: leadership
  tags: leadership, management, delegation, decision-making, team-health, tech-lead
  version: 1.0.0
  author: enigmavibes
---

# Leading a Team

A team lead's job is to produce outcomes through other people: make the goal unmistakable, give people the context and authority to act, hold a clear quality bar, remove obstacles and keep the team healthy enough to sustain it. Help the user act like a multiplier rather than the team's best individual contributor.

## When to use

- First-time managers, tech leads, team captains or project leads.
- Taking over an existing team or building a new one (first 90 days).
- Setting goals, priorities and working agreements.
- Deciding what and how to delegate.
- Diagnosing low ownership, slow decisions, burnout, unclear priorities or friction.

## When not to use

- Structuring individual 1:1s → use `one-on-one-meetings`.
- Delivering a specific piece of feedback → use `giving-feedback`.
- Resolving a specific dispute → use `conflict-resolution`.
- Hiring into the team → use `hiring`.
- Running a specific meeting → use `effective-meetings`.
- Distributed-team logistics → use `remote-work`.

## Workflow

1. **Listen first (weeks 1–3 on a new team).** 1:1 with every member and key stakeholders: What's working? What's broken? What would you change? What do you want from me? Read past docs, incidents, roadmaps. Avoid big changes before you understand why things are the way they are.
2. **Write the direction.** A one-page team charter: mission (why we exist), customers, 2–4 measurable goals for the quarter, what we are explicitly not doing, how we work.
3. **Clarify roles and decision rights.** Who decides what; which decisions are yours, delegated, or joint.
4. **Delegate deliberately** using delegation levels per task and person.
5. **Set standards** — definitions of done, quality bars, response expectations — and model them.
6. **Establish a rhythm:** weekly planning or review, 1:1s, a monthly retrospective, quarterly goal setting.
7. **Monitor health** with a lightweight pulse and act on signals.
8. **Review every quarter:** goals hit, decisions stuck, people growing, your own leverage.

## Best practices

### Direction and context

- **Repeat the goal until people can recite it.** If a team member can't state the top priority in one sentence, it isn't clear yet. Say it in planning, in Slack, in 1:1s.
- **Explain the why, not just the what.** Context lets people make good decisions without you: the customer problem, constraints, the trade-off you'd accept.
- **Make priorities ordered, not a list of equals.** "If you can only do one thing this week, it's X."
- **Write down what you're not doing.** Explicit non-goals stop scope creep and quiet resentment.

### Delegation

- **Use explicit delegation levels:** (1) do exactly this, (2) research and recommend, (3) decide and tell me before acting, (4) decide, act and tell me after, (5) fully own it, no need to report. State the level when handing over.
- **Delegate outcomes, not tasks,** for experienced people: "Reduce onboarding drop-off below 30%" beats "build these 3 screens".
- **Match level to competence and risk,** not to your comfort. Raise the level as trust is earned.
- **Don't take the monkey back.** When someone brings a problem they own, ask "What do you recommend?" before giving an answer.
- **Delegate the interesting work too,** not just the chores. Growth comes from stretch assignments.

### Standards

- **Define "good" concretely:** code review turnaround under 1 business day, every incident gets a blameless review within a week, customer replies within 24 hours, docs updated with each launch.
- **Model the standard yourself** — teams copy what leaders do, not what they say.
- **Address misses early and privately,** and publicly reinforce good examples.
- **Avoid hero culture.** Celebrate prevention and clean hand-offs, not only weekend firefighting.

### Decision-making

- **Name the decision type:** reversible (decide fast, one owner, within days) vs. irreversible (more input, written proposal, explicit sign-off).
- **Assign one decider per decision.** Consensus is nice; a named owner prevents stalls. Use RACI or DACI for cross-team decisions.
- **Use written proposals** (1–2 pages: context, options, recommendation, risks) for important decisions; give a deadline for comments.
- **Disagree and commit.** Once decided, everyone executes fully; revisit only with new information.
- **Communicate decisions with the reasoning** and record them (decision log) so they aren't relitigated.

### Team health

- **Run a monthly pulse** (5 questions, 1–5 scale): clarity of goals, workload sustainability, psychological safety ("I can raise a problem without fear"), growth, collaboration. Watch trends, not single scores.
- **Psychological safety is the top predictor of team effectiveness.** Build it by admitting your own mistakes, thanking people who raise bad news, and running blameless retros.
- **Watch for burnout signals:** sustained > 50-hour weeks, slipping quality, cynicism, withdrawal. Cut scope before people break.
- **Recognize specifically and often:** what they did and its effect, within days.

### Your own leverage

- **Measure yourself by team output,** not your personal commits or tickets.
- **Protect focus time** for the team: batch meetings, shield from churn.
- **Keep a small IC footprint** as a manager (non-critical-path work) so you don't become the bottleneck.

## Checklist

- [ ] Team charter written: mission, 2–4 measurable goals, non-goals.
- [ ] Everyone can state the top priority in one sentence.
- [ ] Decision rights clear; each major decision has one owner.
- [ ] Delegation level stated for every significant hand-off.
- [ ] Quality standards written and modeled.
- [ ] Rhythm in place: planning, 1:1s, retros, quarterly goals.
- [ ] Health pulse run monthly; last results discussed with the team.
- [ ] Each person has at least one growth assignment.

## Examples

### Delegation, before → after

- Before: "Can you look into the flaky tests?" (unclear outcome, level, deadline)
- After: "Our CI fails ~1 in 5 runs due to flaky tests, costing roughly 6 engineer-hours a week. I'd like you to own getting flake rate under 2% by end of month. Level 4: decide your approach, act, and tell me what you did in our Thursday 1:1. Budget: up to 30% of your time. I can help with prioritization if other teams need to fix their tests."

### Team charter (one page)

- **Mission:** Make checkout fast and trustworthy for every customer.
- **Q3 goals:** checkout conversion 61% → 65%; p95 page load < 1.5 s; payment incidents ≤ 1.
- **Non-goals:** new payment methods (Q4), redesign of cart page.
- **Working agreements:** reviews within 1 business day; written proposal for any change touching payments; Friday afternoons meeting-free.

## Anti-patterns

- ❌ Leader as the best engineer doing the hardest tickets → ✅ unblocking, context and growing others.
- ❌ Vague delegation then micromanaging → ✅ explicit outcome, level and check-in point.
- ❌ Ten "top priorities" → ✅ one ordered list.
- ❌ Decisions by endless consensus → ✅ named decider, deadline, disagree and commit.
- ❌ Changing everything in week one → ✅ listen, then change with context.
- ❌ Praising only firefighting → ✅ rewarding prevention and quality.
- ❌ Shielding the team from all information → ✅ sharing context, filtering noise.

## Output format

For a situation: diagnose the root issue (direction, delegation, standards, decisions or health), then give 3–5 concrete actions with scripts where useful. For a new team: produce a 30/60/90-day plan. For charters, delegation briefs or decision proposals: produce the filled template ready to share.

## References

- "High Output Management" (Andrew Grove)
- "The Manager's Path" (Camille Fournier)
- Google Project Aristotle (psychological safety research)
- "Turn the Ship Around!" (L. David Marquet) — intent-based leadership
- "Multipliers" (Liz Wiseman)

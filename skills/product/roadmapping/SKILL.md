---
name: roadmapping
description: Build outcome-based product roadmaps using now/next/later horizons, prioritization frameworks like RICE, ICE, Kano and cost of delay applied honestly, and a clear process for stakeholder alignment and trade-offs. Use when creating or reviewing a roadmap, prioritizing a backlog of initiatives, saying no to requests, or presenting strategy to leadership.
license: MIT
metadata:
  title: Product Roadmapping
  topic: roadmap
  tags: roadmap, prioritization, rice, okr, product-strategy, stakeholders, now-next-later
  version: 1.0.0
  author: enigmavibes
---

# Product Roadmapping

Create roadmaps that communicate strategy — the problems the team will tackle and the outcomes it is aiming for — rather than a feature-delivery schedule that becomes wrong the week after it ships. A good roadmap tells everyone what matters now, why, and what is explicitly not happening.

## When to use

- Creating a product or team roadmap for a quarter, half or year.
- Prioritizing a long list of initiatives, requests or ideas.
- Turning a feature-list roadmap into an outcome-based one.
- Preparing a roadmap review with leadership, sales or customers.
- Handling a flood of stakeholder requests and needing a fair way to say no.

## When not to use

- Discovering which problems exist and testing solutions → use `product-discovery`.
- Specifying a single initiative → use `writing-a-prd`.
- Detailed dates, owners and dependencies for one project → use `project-management` and `estimation`.
- Company vision, mission and market positioning → use `brand-positioning` for positioning; strategy work happens upstream of the roadmap.

## Workflow

1. **Start from strategy.** Collect company goals/OKRs, product vision, target segments and constraints. If they are missing, write a provisional strategy statement and flag it — a roadmap without strategy is just a list.
2. **Define 2–4 outcome themes.** Each theme is a problem area tied to a measurable outcome (e.g. "Faster time-to-value for new teams — activation 31% → 38%").
3. **Gather inputs.** Customer research, usage data, sales/CS requests (with revenue attached), tech debt and platform needs, competitive moves. Record the source and evidence of each.
4. **Frame items as problems.** Rewrite "Build Salesforce integration" as "Sales-led accounts can't sync deals, blocking 12 open opportunities worth €340k".
5. **Prioritize with a framework, then apply judgement.** RICE, ICE, cost of delay/WSJF or Kano — pick one, use it consistently, and document the inputs. Scores inform the debate; they don't end it.
6. **Lay out now / next / later.** Now = committed, in progress or starting this cycle (high confidence, more detail). Next = likely, being discovered (medium confidence). Later = directional (low confidence, coarse). No dates beyond "now" unless there is a real external deadline.
7. **List what's not on the roadmap.** Explicit "not now" items with the reason; it prevents re-asking and shows trade-offs were made.
8. **Align stakeholders.** Pre-wire key stakeholders 1:1 before the group review; present outcomes and trade-offs, not a feature list.
9. **Publish versions for each audience.** Internal detailed, executive one-page, customer-facing (themes only, no dates, with a disclaimer).
10. **Review on a fixed cadence.** Monthly check, quarterly re-plan; move items between columns based on evidence.

## Best practices

### Outcome orientation

- **Each roadmap item answers "so that…".** If you can't name the outcome or the metric it moves, it's not ready to be on the roadmap.
- **Commit to outcomes, stay flexible on solutions.** "Reduce onboarding drop-off" is stable for a quarter; the specific solution may change three times.
- **Include enabling work.** Platform, reliability and tech-debt items belong on the roadmap with their outcome ("cut deploy time from 40 to 10 min, so teams ship twice as often").

### Prioritization, used honestly

- **RICE = (Reach × Impact × Confidence) ÷ Effort.** Reach per period (users/quarter); Impact on a fixed scale (3 = massive, 2 = high, 1 = medium, 0.5 = low, 0.25 = minimal); Confidence 100/80/50%; Effort in person-months.
- **Make confidence honest.** An idea with no evidence gets 50% at best. Inflated confidence is the most common way RICE is gamed.
- **Use cost of delay for time-sensitive work.** Regulatory dates, contract renewals and seasonal windows have value that decays; WSJF (cost of delay ÷ duration) surfaces them.
- **Use Kano for feature mix.** Basic expectations (must-haves that only cause pain when missing), performance (more is better), delighters (unexpected). Don't over-invest in delighters while basics are broken.
- **Show the inputs, not just the score.** A sortable table with reach, impact, confidence and effort lets stakeholders challenge assumptions instead of the result.
- **Don't let the spreadsheet decide alone.** Strategic bets, dependencies and team capacity legitimately override scores — write down why when you do.

### Stakeholder alignment

- **Pre-wire, then present.** Surprises in a group meeting become defensive positions.
- **Say no with reasons and alternatives.** "Not this quarter: it scores low on reach (3 accounts). We'll revisit in Q3, and here's a workaround."
- **Separate requests from commitments.** Log every request with source and evidence; only the roadmap review turns requests into commitments.
- **Give sales something safe to say.** Themes and problems they can share, never internal dates.

### Format

- **Prefer now/next/later over Gantt timelines.** Timelines imply false certainty; dates beyond 6–8 weeks are guesses.
- **Keep it to one page per audience.** Details live in linked PRDs and discovery docs.

## Checklist

- [ ] Strategy and company goals referenced at the top.
- [ ] 2–4 themes, each tied to a measurable outcome.
- [ ] Items framed as problems with evidence and source.
- [ ] One prioritization framework applied consistently, inputs visible.
- [ ] Confidence scores reflect actual evidence.
- [ ] Now / Next / Later with decreasing detail and certainty.
- [ ] Explicit "not now" list with reasons.
- [ ] Capacity check: "now" fits the team's real throughput.
- [ ] Audience-specific versions; customer version has no dates.
- [ ] Review cadence set.

## Examples

### RICE table

| Initiative (problem) | Reach/qtr | Impact | Confidence | Effort (pm) | RICE |
|---|---|---|---|---|---|
| New admins don't know what to set up first | 4,000 | 2 | 80% | 2 | 3,200 |
| Invites not accepted by teammates | 2,500 | 1 | 80% | 1 | 2,000 |
| Salesforce sync for sales-led accounts | 40 | 3 | 100% | 4 | 30 |
| Dark mode | 6,000 | 0.25 | 50% | 1.5 | 500 |

Judgement call written down: Salesforce sync scores low on reach but unblocks €340k pipeline with a contractual date → placed in "Next" with a cost-of-delay note, not ignored.

### Now / Next / Later (outcome-based)

```
Theme: Faster time-to-value (activation 31% → 38%)
  NOW    Guided setup for new admins · Shareable invite links
  NEXT   Templates by use case · Import column mapping
  LATER  In-app onboarding coach
Theme: Win sales-led accounts (enterprise win rate 18% → 25%)
  NOW    SSO enforcement
  NEXT   Salesforce sync
  LATER  Audit log exports
Not now: Dark mode (low impact), native desktop app (no evidence of demand)
```

## Anti-patterns

- ❌ Feature list with delivery dates for 12 months → ✅ outcome themes with now/next/later horizons.
- ❌ Loudest stakeholder or biggest customer wins → ✅ transparent framework, visible inputs, documented overrides.
- ❌ RICE with every confidence at 100% → ✅ confidence tied to evidence.
- ❌ Roadmap that fills 120% of capacity → ✅ "now" fits real throughput with slack for bugs and discovery.
- ❌ Sharing internal dates with customers → ✅ themes only, with a disclaimer.
- ❌ No "not doing" list → ✅ explicit trade-offs.
- ❌ Roadmap set once a year → ✅ reviewed monthly, re-planned quarterly.

## Output format

Deliver: strategy context (3 lines); themes with outcome metrics; a prioritization table with inputs; the now/next/later roadmap; the "not now" list with reasons; risks and dependencies; and a short stakeholder narrative (5–8 sentences) explaining the trade-offs. For reviews of an existing roadmap, list issues by severity with the corrected version of each item.

## References

- C. Todd Lombardo et al., *Product Roadmaps Relaunched*
- Intercom's RICE prioritization model
- Don Reinertsen, *The Principles of Product Development Flow* (cost of delay)
- Noriaki Kano, Kano model of customer satisfaction
- John Doerr, *Measure What Matters* (OKRs)

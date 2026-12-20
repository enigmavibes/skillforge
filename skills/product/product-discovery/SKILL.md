---
name: product-discovery
description: Run continuous product discovery with opportunity solution trees, assumption mapping, fast prototypes and experiments, so teams decide what to build from evidence instead of opinions. Use when choosing between feature ideas, framing an outcome, planning user research or tests, mapping risky assumptions, or deciding whether an idea is ready for delivery.
license: MIT
metadata:
  title: Product Discovery
  topic: discovery
  tags: product-discovery, opportunity-solution-tree, assumptions, prototyping, experiments, user-research, product
  version: 1.0.0
  author: enigmavibes
---

# Product Discovery

Help a product team reduce the risk of building the wrong thing. Discovery tests four risks before delivery commits: **value** (will they want it?), **usability** (can they use it?), **feasibility** (can we build it?) and **viability** (does it work for the business — legal, sales, cost?). The output is not a document; it is a confident, evidence-backed decision about what to build next.

## When to use

- A team has an outcome to move (e.g. retention, activation) and many competing ideas.
- Stakeholders push solutions and you need a structured way to compare them.
- Planning interviews, prototype tests or experiments for an upcoming initiative.
- Deciding whether an idea is ready for a PRD and engineering.
- Setting up a weekly discovery cadence for a product trio (PM, designer, tech lead).

## When not to use

- Validating an idea for a company that does not exist yet → use `startup-validation`.
- Writing the spec once a solution is chosen → use `writing-a-prd`.
- Sequencing validated initiatives over quarters → use `roadmapping`.
- Optimizing a live funnel with A/B tests at scale → use `growth-experiments`.

## Workflow

1. **Anchor on one outcome.** A measurable product outcome the team can influence (e.g. "increase % of new teams active in week 4 from 22% to 30%"), not a business outcome it can't directly move (revenue) nor an output (ship feature X).
2. **Map the customer journey.** Sketch the experience end-to-end around that outcome; mark where users struggle, drop or hack around.
3. **Collect opportunities.** Opportunities are customer needs, pain points or desires — phrased from the customer's view ("I don't know which report to start with"), sourced from interviews, support tickets, analytics and sales calls.
4. **Build the opportunity solution tree.** Outcome at the top → opportunities (grouped into parent/child) → candidate solutions → assumption tests. Keep it visible and update weekly.
5. **Choose a target opportunity.** Compare a few by size (how many, how often), severity, strategic fit and your ability to win. Pick one; park the rest.
6. **Generate several solutions.** At least three for the target opportunity, including a cheap/boring one. Comparing options beats falling in love with the first idea.
7. **Map assumptions.** For each serious solution, list desirability, usability, feasibility, viability and ethics assumptions. Plot them on importance × evidence; the important-and-unproven quadrant is what you test.
8. **Test assumptions, not whole ideas.** Use the cheapest test that produces evidence: one-question surveys, data mining, fake-door tests, prototypes, concierge pilots, technical spikes.
9. **Decide.** Commit, iterate, or discard based on pre-agreed thresholds. Move committed solutions to delivery with the evidence attached.
10. **Keep the cadence.** Talk to customers every week (even 2–3 interviews), review the tree, run several small tests in parallel.

## Best practices

### Interviews

- **Ask for stories, not opinions.** "Tell me about the last time you…" uncovers real behaviour and context; "would you like…" uncovers politeness.
- **Automate recruiting.** An in-product prompt or a standing panel makes weekly interviews sustainable; ad-hoc recruiting kills cadence.
- **Synthesize immediately.** After each interview, fill a one-page interview snapshot: quote, key moments, opportunities, insights. Don't let notes pile up.

### Opportunity solution trees

- **Keep opportunities solution-free.** "Need a dashboard" is a solution in disguise; "can't tell if my campaign is working" is an opportunity.
- **Break big opportunities down** until children are small enough to solve in a few weeks.
- **Compare and contrast.** Choose between siblings, not between one idea and nothing.

### Assumptions and experiments

- **Write assumptions as falsifiable statements.** "At least 30% of admins who see the import prompt will start an import in the first session."
- **Set success criteria before the test.** Decide in advance what result means go, iterate or kill.
- **Match fidelity to risk.** Paper sketch or clickable prototype for usability; fake door or pre-order for demand; spike for feasibility; a chat with legal/finance for viability.
- **Run tests in parallel.** Several small tests per week beat one big test per month.
- **Respect statistics where it matters.** Qualitative tests with 5 users reveal most usability issues; quantitative claims about conversion need adequate sample sizes (see `growth-experiments`).

### Team and stakeholders

- **Discover as a trio.** PM, designer and engineer attend interviews and generate solutions together; engineers often spot the cheapest test or the infeasible idea early.
- **Show your work.** Share the tree and test results openly; stakeholders accept "no" more easily when they see the evidence.
- **Discovery and delivery run in parallel**, not as phases. A small share of team time each week, every week.

## Checklist

- [ ] One measurable product outcome agreed with leadership.
- [ ] Opportunities sourced from real customer evidence and phrased as needs.
- [ ] Opportunity solution tree exists and is current.
- [ ] Target opportunity chosen by comparing alternatives.
- [ ] At least three solutions considered for it.
- [ ] Assumptions mapped across value, usability, feasibility, viability.
- [ ] Riskiest assumptions tested with pre-defined success criteria.
- [ ] Decision documented with evidence before handing to delivery.
- [ ] Weekly customer contact maintained.

## Examples

### Opportunity solution tree (excerpt)

```
Outcome: % of new teams active in week 4: 22% → 30%
├── Opp: "I don't know what to set up first"
│   ├── Sol A: Setup checklist with 3 steps
│   ├── Sol B: Templates by use case at signup
│   └── Sol C: 15-min onboarding call for teams > 10 seats
├── Opp: "My teammates never accepted the invite"
│   ├── Sol D: Invite via shareable link
│   └── Sol E: Reminder from the teammate's own manager
└── Opp: "Data import breaks on our CSV format"
    └── Sol F: Column-mapping step
```

### Assumption test card

> **Solution B — templates at signup.** Riskiest assumption (desirability): "≥ 40% of new admins will pick a template rather than start blank."
> **Test:** fake-door step in signup for 1 week (≈ 900 signups); selecting a template shows "coming soon, we've set up a starter project for you".
> **Success:** ≥ 40% pick a template → build it; 20–40% → test template names with 5 users; < 20% → drop B, test A.
> **Result:** 47% picked a template, "Client project" chosen 3× more than others → build B, starting with that template.

## Anti-patterns

- ❌ Roadmap of features handed down, discovery = "validate it" → ✅ outcome given, team discovers how to reach it.
- ❌ One idea, tested to confirm it → ✅ compare at least three solutions.
- ❌ Big-bang research project every six months → ✅ small weekly customer touchpoints.
- ❌ Testing the whole idea with a full build → ✅ testing the riskiest assumption with the cheapest method.
- ❌ Success criteria invented after seeing the data → ✅ thresholds set before the test.
- ❌ Discovery done by the PM alone → ✅ the trio discovers together.
- ❌ Asking customers what to build → ✅ learning their problems and context, then designing solutions.

## Output format

Provide: the outcome statement; an opportunity solution tree (indented text or Mermaid); the chosen opportunity with rationale; 3+ solutions; an assumption map (table: assumption, category, importance, evidence, test); 1–3 test cards with method, sample, duration and go/iterate/kill thresholds; and a next-week discovery plan.

## References

- Teresa Torres, *Continuous Discovery Habits*
- Marty Cagan, *Inspired* and *Empowered* (four product risks)
- David Bland & Alex Osterwalder, *Testing Business Ideas*
- Jakob Nielsen, Nielsen Norman Group usability testing guidance

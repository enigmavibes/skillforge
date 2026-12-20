---
name: agile-delivery
description: Run agile delivery that ships working software in thin vertical slices, with an ordered backlog, WIP limits, ceremonies that earn their time, real demos and honest inspect-and-adapt loops. Use when setting up or fixing a Scrum or Kanban process, slicing stories, ordering a backlog, or diagnosing a team that is busy but not shipping.
license: MIT
metadata:
  title: Agile Delivery
  topic: agile
  tags: agile, scrum, kanban, backlog, user-stories, wip, delivery
  version: 1.0.0
  author: enigmavibes
---

# Agile Delivery

Help a team deliver value continuously: small, independently valuable increments reaching real users often, with a process light enough that it never becomes the work. Judge every practice by one question: does it shorten the time from idea to validated value, or does it just generate ceremony?

## When to use

- Setting up a delivery process for a new team or product (Scrum, Kanban or a hybrid).
- Slicing an epic or a large story into thin vertical slices.
- Ordering a backlog or running backlog refinement.
- Diagnosing symptoms: sprints that never finish, everything "90% done", long cycle times, demos with nothing to show, retros that change nothing.
- Designing a lightweight cadence of ceremonies for a remote or small team.

## When not to use

- Producing forecasts and dates for stakeholders → use `estimation`.
- Cross-team programs with contracts, budgets, vendors and formal change control → use `project-management`.
- Deciding *what* problems are worth solving → use `product-discovery`; sequencing themes over quarters → use `roadmapping`.
- Writing the spec for a single feature → use `writing-a-prd`.

## Workflow

1. **Diagnose the current flow.** Ask for: team size, cadence, how work enters, a sample of 10 recent items with start/finish dates, and where items wait. Compute cycle time and throughput if data exists.
2. **Choose the frame.** Scrum (fixed sprints, sprint goal) suits teams needing rhythm and stakeholder checkpoints; Kanban (continuous flow, WIP limits) suits interrupt-driven or ops-heavy teams. Both need a single ordered backlog and a definition of done.
3. **Define "done".** Code reviewed, tested, deployed to production (behind a flag if needed), observable, documented where users need it. "Done" that excludes production is a hidden queue.
4. **Slice the work vertically.** Each slice crosses UI → logic → data and delivers something a user or stakeholder can see or use. Aim for items finishable in 1–3 days.
5. **Order the backlog.** Top items are refined and small; lower items stay coarse. Order by value, risk reduction, learning and dependencies — not by who shouts loudest.
6. **Set WIP limits.** Start with WIP ≈ number of people (or fewer) per column; lower it until work starts flowing. Stop starting, start finishing.
7. **Run only useful ceremonies.** Planning (goal + first items), a short daily sync about flow, refinement, a demo with real users or stakeholders, a retro that produces one experiment.
8. **Inspect and adapt.** Track cycle time, throughput and escaped defects; review them in retro; change one thing at a time and check its effect two iterations later.

## Best practices

### Slicing

- **Slice by user-visible behaviour, never by layer.** "Build the API" then "build the UI" delivers nothing until both are done. Instead: "Guest can check out with one card type, no coupons".
- **Use slicing patterns.** Split by workflow step, by business rule (simple case first), by data variation, by interface (one platform first), by happy path vs errors, by "manual first, automated later", or by performance (works, then fast).
- **Apply INVEST as a sanity check.** Independent, Negotiable, Valuable, Estimable, Small, Testable. If a story fails "Valuable", it is a task, not a story.
- **Spike when uncertainty dominates.** Time-box research (½–2 days) with a concrete question and a written answer.

### Backlog

- **One ordered list, one owner.** Parallel priority lists produce context switching. The product owner orders; the team says what is feasible.
- **Refine just in time.** Keep ~1–2 iterations of ready work. Detailed stories for month three are waste: they will change.
- **Write acceptance criteria as examples.** Given/When/Then or a small table of inputs and expected outputs. Examples expose misunderstandings faster than prose.
- **Prune ruthlessly.** Anything untouched for 90 days gets archived. A 600-item backlog is a graveyard, not a plan.

### Flow and WIP

- **Limit WIP to cut cycle time.** By Little's Law, average cycle time = WIP ÷ throughput: halving WIP at constant throughput halves cycle time.
- **Swarm on the oldest item.** Before pulling new work, ask "what can I do to help finish something already in progress?"
- **Make waiting visible.** Add explicit "waiting for review" / "waiting for QA" columns; most delay lives in queues, not in work.
- **Track aging work-in-progress.** Flag any item older than the team's 85th-percentile cycle time and discuss it at the daily sync.

### Ceremonies

- **Daily sync ≤ 15 minutes, walk the board right to left.** Talk about items, not people's activity reports.
- **Sprint goal over sprint scope.** A single sentence of intent lets the team trade scope while still succeeding.
- **Demo working software in production-like conditions.** No slides. Invite real users or the stakeholders who requested the work; record their feedback as backlog items.
- **Retro yields one experiment, owned and dated.** Review last retro's experiment first. Vary formats (start/stop/continue, 4Ls, timeline) to avoid autopilot.

### Quality

- **Build quality in.** CI on every merge, automated tests at the right levels, trunk-based development with short-lived branches (< 2 days), feature flags to decouple deploy from release.
- **Fix bugs before features** when they affect users; treat recurring escaped defects as a process signal.

## Checklist

- [ ] Single ordered backlog with a named owner.
- [ ] Written definition of done that includes production deployment.
- [ ] Top items are vertical slices finishable in 1–3 days, with example-based acceptance criteria.
- [ ] Explicit WIP limits on the board; wait states visible.
- [ ] Cycle time and throughput measured from real data.
- [ ] Each ceremony has a clear output (goal, plan, feedback, experiment).
- [ ] Demos show working software to real users or requesters.
- [ ] Retro experiments are tracked and reviewed.
- [ ] Deploys are frequent and decoupled from releases (feature flags).

## Examples

### Slicing an epic

Epic: "Customers can pay invoices online."

- ❌ Horizontal: (1) payment DB schema, (2) Stripe integration, (3) invoice page UI, (4) emails — nothing shippable for weeks.
- ✅ Vertical slices, each releasable behind a flag:
  1. Customer pays a single invoice in full by card (one currency) and sees a confirmation page.
  2. Receipt email sent after successful payment.
  3. Failed card shows a clear error and lets the customer retry.
  4. Partial payments.
  5. Second currency.
  6. Pay several invoices at once.

Slice 1 reaches internal users on day 3; real customers by day 6, and you learn whether people even use online payment before building slices 4–6.

### Diagnosing a stuck team

Data: 7 developers, 19 items "in progress", median cycle time 16 days, throughput 6 items/week. Little's Law predicts ~3.2 weeks cycle time — matching reality. Action: WIP limit of 8 across "In progress + Review", daily swarm on aging items, review SLA of 4 hours. Expected cycle time at same throughput: 8 ÷ 6 ≈ 1.3 weeks.

## Anti-patterns

- ❌ "Agile" as two-week mini-waterfalls (design sprint, build sprint, test sprint) → ✅ every slice designed, built, tested and shipped together.
- ❌ Story points used to compare teams or as a productivity target → ✅ points (if used at all) only for the team's own planning; prefer throughput.
- ❌ Carrying half the sprint over, every sprint → ✅ commit to a goal, pull less, finish more.
- ❌ Demo of screenshots or a staging environment nobody will use → ✅ live software, ideally in production behind a flag.
- ❌ Retro complaints with no change → ✅ one owned, time-boxed experiment per retro.
- ❌ Ticket per technical layer → ✅ ticket per user-visible behaviour.
- ❌ Starting new work while reviews pile up → ✅ WIP limits and "stop starting, start finishing".

## Output format

For process design: a one-page operating model (frame, cadence table with ceremony / length / output, definition of done, WIP limits, metrics). For slicing: the epic, then a numbered list of vertical slices each with a one-line acceptance example, marking the first releasable slice. For diagnosis: observed symptoms → likely causes (with data) → 2–3 prioritized changes and how to measure them.

## References

- Scrum Guide (Schwaber & Sutherland, 2020 revision)
- David J. Anderson, *Kanban*
- Daniel Vacanti, *Actionable Agile Metrics for Predictability*
- Mike Cohn, *User Stories Applied*
- Forsgren, Humble & Kim, *Accelerate* (DORA metrics)

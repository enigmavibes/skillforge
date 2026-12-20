---
name: project-management
description: Plan and run projects with a clear scope, named owners, milestones, a critical path, a living risk register, honest status reporting and lightweight change control. Use when kicking off a project, building a plan or RACI, writing a status report, managing slipping deadlines, or handling scope changes across teams or vendors.
license: MIT
metadata:
  title: Project Management
  topic: project-management
  tags: project-management, planning, milestones, risk, raci, status-report, critical-path
  version: 1.0.0
  author: enigmavibes
---

# Project Management

Turn a goal into a plan that people trust and then keep it true. A good project manager makes the work visible, makes ownership unambiguous, sees problems early, and tells the truth about status — so decisions get made while they are still cheap.

## When to use

- Kicking off a project: charter, scope, stakeholders, plan.
- Building a work breakdown, milestone plan, dependency map or critical path.
- Writing a RACI or deciding who owns what.
- Creating or reviewing a risk register.
- Writing weekly status reports or executive updates.
- A project is slipping, scope is creeping, or stakeholders disagree on what was promised.
- Coordinating across teams, departments, agencies or vendors (launches, migrations, events, office moves).

## When not to use

- Day-to-day flow inside a single software team → use `agile-delivery`.
- Producing the estimates themselves → use `estimation` (this skill consumes them).
- Deciding which projects to do this year → use `roadmapping`.
- Defining product requirements → use `writing-a-prd`.

## Workflow

1. **Write a one-page charter.** Objective (outcome, not activity), success criteria, scope in/out, constraints (date, budget, people), sponsor, project lead, key stakeholders. Get the sponsor to approve it in writing.
2. **Break down the work.** Build a work breakdown structure down to deliverables of ≤ 1–2 weeks each, each with a single owner. Deliverables are nouns ("signed vendor contract"), not verbs ("work on contract").
3. **Map dependencies and find the critical path.** List predecessor relationships; the longest chain of dependent tasks sets the earliest finish date. Mark it — that is where management attention goes.
4. **Set milestones.** 4–8 meaningful checkpoints with objective exit criteria ("UAT signed off by finance"), not calendar markers.
5. **Assign ownership.** RACI for decisions and deliverables: exactly one Accountable per row. Confirm each owner has agreed and has capacity.
6. **Build the risk register.** Brainstorm with the team (pre-mortem: "it's six months later and the project failed — why?"). Score likelihood × impact, assign owners and mitigation or contingency actions.
7. **Establish the cadence.** Weekly working session, weekly written status, monthly steering with the sponsor. Define where the plan lives (one source of truth).
8. **Control changes.** Any change to scope, date or budget goes through a short change request: what, why, impact on time/cost/risk, decision, who decided.
9. **Track and report.** Compare actual vs plan on critical-path milestones, update risks, escalate early with options.
10. **Close properly.** Confirm success criteria, hand over to operations, archive documents, run a retrospective, release people.

## Best practices

### Scope and plan

- **Define done for the project, not just tasks.** Success criteria are measurable: "all 1,200 customers migrated with < 0.5% support tickets" beats "migration complete".
- **Plan at two resolutions.** Detailed for the next 4–6 weeks, milestones only beyond. Detailed far-future plans create false precision.
- **Put buffers at the end of chains, not inside every task.** Padding each task gets consumed (Parkinson's law); a visible project buffer protects the date and shows burn-down of contingency.
- **Watch the critical path weekly.** A one-day slip on the critical path is a one-day slip of the project; a slip elsewhere may be free (float).

### Ownership and communication

- **One name per deliverable.** "Team" or "IT" is not an owner. Shared ownership means no ownership.
- **Make decisions explicit.** Keep a decision log: date, decision, decider, rationale. It prevents relitigation.
- **Tailor communications.** Executives want status, decisions needed and risks in five lines; the working team wants task-level detail.

### Status reporting

- **Use RAG with definitions.** Green: on track for milestones; Amber: at risk, recovery plan within current resources; Red: will miss a milestone or budget without a decision from above.
- **Report trends, not just states.** "Amber, improving" vs "Amber, worsening" changes the conversation.
- **Escalate with options.** "We will miss March 1 by ~2 weeks. Options: (A) cut reporting module → on time; (B) add a contractor at €18k → 1 week late; (C) accept 2-week slip. Recommend A. Need decision by Friday."
- **Never watermelon-report.** Green outside, red inside destroys trust. Bad news early is a service; bad news late is a failure.

### Risk management

- **Write risks as cause → event → effect.** "Because the vendor API is in beta, it may change before launch, forcing rework of the integration (2–3 weeks)."
- **Distinguish risks from issues.** A risk may happen; an issue has happened. Issues need actions now; risks need mitigation or contingency.
- **Review the top five risks every week.** A risk register reviewed once at kickoff is decoration.
- **Prefer mitigation that reduces likelihood early** (prototype the risky integration in week 1) over contingency that merely absorbs impact.

### Change control

- **Keep it light but real.** A two-paragraph change request with impact analysis is enough; what matters is that time, cost and scope trade-offs are decided consciously by the right person.
- **Re-baseline openly.** When the plan changes materially, publish a new baseline and keep the old one for comparison.

## Checklist

- [ ] Charter approved by sponsor: objective, success criteria, scope in/out, constraints.
- [ ] Work broken into deliverables of ≤ 2 weeks, each with one owner.
- [ ] Dependencies mapped; critical path identified and visible.
- [ ] 4–8 milestones with objective exit criteria.
- [ ] RACI with exactly one Accountable per deliverable/decision.
- [ ] Risk register with scores, owners and actions; top risks reviewed weekly.
- [ ] Single source of truth for the plan; status cadence agreed.
- [ ] Change requests logged with impact and decision.
- [ ] Status reports include RAG + trend, decisions needed, top risks.
- [ ] Closure: success criteria checked, handover done, retrospective held.

## Examples

### Weekly status report (good)

```
Project: CRM migration — Week 7 of 14 — Status: AMBER (worsening)
Summary: Data mapping finished; sandbox import blocked by vendor field-limit bug.
Milestones: M3 Data mapping ✅ (Feb 2) · M4 Sandbox import ⚠ planned Feb 9 → forecast Feb 16 · Go-live Mar 15 (at risk, 4 days float left)
Decisions needed: Approve workaround (split custom fields, +3 dev days) by Wed — owner: Sales Ops director.
Top risks: (1) vendor fix date unknown — mitigation: workaround above; (2) 2 of 6 regional leads not trained — training booked Feb 20.
Next week: sandbox import, UAT scripts drafted, cutover runbook v1.
```

### Risk register row

| ID | Risk (cause → event → effect) | L (1–5) | I (1–5) | Score | Owner | Response |
|----|------|---|---|---|---|---|
| R4 | Legal review queue is 3 weeks → contract signed late → vendor can't start in March, go-live slips 3+ weeks | 3 | 5 | 15 | PM | Submit contract draft now; pre-book legal slot; contingency: start with LOI |

## Anti-patterns

- ❌ Plan as a giant Gantt chart nobody updates → ✅ milestones + critical path + next 6 weeks in detail, updated weekly.
- ❌ "Team" as owner → ✅ one named person per deliverable and decision.
- ❌ Green status until the week before the deadline → ✅ early amber with a recovery plan and options.
- ❌ Silent scope additions in meetings → ✅ every change logged with impact and an explicit decision.
- ❌ Risk register created at kickoff and forgotten → ✅ top risks reviewed every week.
- ❌ Padding every task → ✅ realistic estimates plus a visible project buffer.
- ❌ Project "ends" at launch → ✅ handover, success check and retrospective.

## Output format

For kickoff: charter (one page), milestone table (milestone, exit criteria, date, owner), RACI table, top-10 risk register. For status: the template above — one-line status with RAG and trend, milestones, decisions needed, top risks, next steps. For a slipping project: root cause, current forecast with range, 2–3 recovery options with trade-offs, and a recommendation.

## References

- PMI, *PMBOK Guide* (7th edition) — principles and performance domains
- PRINCE2 (management by exception, tolerances, change control)
- Eliyahu Goldratt, *Critical Chain* (buffers)
- Gary Klein, the pre-mortem technique

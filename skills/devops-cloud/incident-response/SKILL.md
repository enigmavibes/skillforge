---
name: incident-response
description: Run production incidents calmly and write blameless postmortems — severity classification, clear roles with an incident commander, mitigation before root cause, timed stakeholder updates, and action items that prevent recurrence. Use when an outage or degradation is happening, setting up an on-call and incident process, drafting status updates, or writing a postmortem.
license: MIT
metadata:
  title: Incident Response
  topic: incidents
  tags: incident-response, sre, on-call, postmortem, outage, reliability, devops
  version: 1.0.0
  author: enigmavibes
---

# Incident Response

Restore service first, understand later. A good incident has one commander, a shared timeline, regular communication and a bias for reversible mitigations (rollback, failover, feature flag off). Afterwards, a blameless postmortem turns the pain into specific, owned improvements.

## When to use

- Something is broken or degraded in production right now.
- Defining severity levels, on-call rotations, escalation paths and incident tooling.
- Drafting internal or customer-facing status updates.
- Writing or reviewing a postmortem and its action items.

## When not to use

- Security breaches involving attackers or data exposure → follow the security incident process (legal, forensics, evidence preservation) on top of this; don't wipe evidence while mitigating.
- Designing the alerts that detect incidents → use `observability`.
- Fixing the pipeline that shipped the bad change → use `ci-cd-pipelines`.

## Workflow

1. **Declare early.** If in doubt, declare. Open an incident channel (`#inc-2026-03-04-checkout`), start a timeline, page the on-call owner.
2. **Assign roles.** Incident Commander (IC) coordinates and decides; Ops/Tech lead investigates and changes systems; Communications lead writes updates; Scribe keeps the timeline. In small teams one person may hold two roles — never IC + hands-on debugging for long.
3. **Assess severity** with the table below; it sets who is paged and the update cadence.
4. **Mitigate first.** What changed recently? Roll back the deploy, disable the feature flag, fail over, scale up, block the abusive traffic, shed load. Prefer reversible actions; announce every change in the channel before doing it.
5. **Communicate on a fixed cadence** (SEV1: every 30 min; SEV2: every 60 min), even if "no change". Update the status page for customer impact.
6. **Confirm recovery** with user-facing metrics (SLIs back to normal for 15–30 min), not just "the pod is green".
7. **Resolve and hand off.** Close the incident, record end time, assign a postmortem owner and due date (within 5 business days for SEV1/2).
8. **Postmortem** — blameless, focused on systems and decisions, with prioritized action items tracked to completion.

## Best practices

### Severity levels (adapt to the org)

| Level | Definition | Response |
|-------|-----------|----------|
| SEV1 | Critical user journey down or data loss/security exposure for many users | Page immediately, IC assigned, updates every 30 min, exec + status page |
| SEV2 | Major degradation or a key feature down for a subset of users | Page owner, IC assigned, updates every 60 min |
| SEV3 | Minor impact, workaround exists | Business hours, ticket, no status page |
| SEV4 | No user impact (near miss) | Ticket, optional review |

- **Severity can change** — upgrade quickly, downgrade only once impact is confirmed reduced.
- **Use SLO burn and customer reports** to set severity, not internal metrics alone.

### Command and coordination

- **One IC, explicitly named** ("I'm IC"). The IC does not debug; they track hypotheses, assign tasks with owners and deadlines, and make calls.
- **Single channel, single source of truth.** Side conversations in DMs create split-brain. Use a bridge call for SEV1 plus the channel for the record.
- **Use clear, closed-loop instructions:** "Ana, roll back checkout to 1.41.2 and report in 10 min" → "Rollback started… done, error rate dropping."
- **Hand over explicitly** after ~2–3 hours or at shift end: current state, hypotheses, in-flight actions.
- **Protect responders:** pull in help early; tired people make mistakes; stakeholders ask the comms lead, not the engineers.

### Mitigation

- **First question: what changed?** Deploys, config, feature flags, infra changes, traffic patterns, dependency status pages, certificates, quotas.
- **Rollback beats roll-forward** when a recent change correlates with the impact — even before you prove causation.
- **Stop the bleeding, preserve evidence:** take snapshots/log exports before restarting or deleting things when feasible.
- **Avoid risky "fixes" under pressure**: no untested schema changes or large refactors mid-incident.

### Communication

- **Each update: what's impacted, what we're doing, next update time.** Plain language, no speculation on root cause, no blame.
- **External updates** focus on customer impact and workarounds; acknowledge quickly (within 15–30 min for SEV1).
- **Close with a resolution update** and, for significant incidents, a public summary once the postmortem is done.

### Postmortems

- **Blameless:** people acted reasonably given their information and tools; ask "how did the system allow this?" not "who did this?".
- **Contents:** summary, impact (duration, users, revenue/SLO budget), timeline (detection, escalation, mitigation, resolution, in UTC), root cause and contributing factors, what went well, where we got lucky, action items.
- **Look beyond a single root cause:** detection gaps (how long until we knew?), response gaps (paging, access, runbooks), and design gaps.
- **Action items are specific, owned and dated** — "Add canary analysis to checkout deploys (owner: Lee, due 2026-03-31)" not "be more careful". Prioritize those that prevent recurrence or shorten detection.
- **Track metrics:** MTTD, MTTA, MTTR, incidents per severity, action-item completion rate; review recurring themes quarterly.

### Preparedness

- **Runbooks linked from alerts**, tested on game days.
- **Pre-provisioned access** (break-glass accounts) so responders aren't blocked at 3 a.m.
- **Incident tooling:** slash commands to open channels, status page integration, timeline capture (incident.io, PagerDuty, Rootly, FireHydrant, or a simple template).
- **Practice:** quarterly game days or chaos experiments on non-critical paths first.

## Checklist

- [ ] Incident declared, channel opened, timeline started.
- [ ] IC, ops lead, comms lead named.
- [ ] Severity set and revisited.
- [ ] Recent changes reviewed; reversible mitigation attempted first.
- [ ] Every system change announced before execution.
- [ ] Updates sent on cadence; status page updated for customer impact.
- [ ] Recovery verified on user-facing SLIs.
- [ ] Postmortem owner and date assigned; postmortem blameless with dated, owned actions.

## Examples

### Status update template

```text
[SEV1] Checkout failures — update #3 — 14:30 UTC
Impact: ~40% of checkout attempts failing in EU since 13:52 UTC. Browsing unaffected.
Current status: Error rate correlated with release 1.42.0 (13:48). Rollback to 1.41.2 in progress.
Next steps: Confirm error rate recovery after rollback; verify no duplicate charges.
Next update: 15:00 UTC or sooner if status changes.
IC: Sam · Comms: Priya
```

### Postmortem skeleton (worked excerpt)

```markdown
## Summary
On 2026-03-04 from 13:52 to 14:41 UTC (49 min), 38% of EU checkout requests failed
after release 1.42.0 introduced a connection-pool misconfiguration.

## Impact
~4,100 failed checkouts; 62% of the monthly checkout error budget consumed. No data loss.

## Timeline (UTC)
13:48 1.42.0 deployed · 13:52 errors begin · 14:03 burn-rate page · 14:07 IC declared SEV1
14:18 rollback started · 14:26 error rate normal · 14:41 resolved after 15 min stable

## Contributing factors
- Pool size read from an env var renamed in 1.42.0; default of 2 applied silently.
- Canary analysis not enabled for checkout; staging traffic too low to reveal it.
- Detection took 11 min (alert window 10 min).

## What went well / where we got lucky
- Rollback was one command; comms on cadence.
- Lucky: incident happened outside the evening peak.

## Action items
| Action | Type | Owner | Due |
|--------|------|-------|-----|
| Fail startup on missing required config | Prevent | Lee | 03-15 |
| Enable automated canary analysis on checkout | Detect/Prevent | Ana | 03-31 |
| Add 5-min fast-burn window to checkout alert | Detect | Sam | 03-10 |
```

## Anti-patterns

- ❌ Debugging for an hour before declaring → ✅ declare early, downgrade later.
- ❌ Everyone investigating, nobody coordinating → ✅ a named IC who doesn't debug.
- ❌ Hunting the root cause while users are down → ✅ mitigate (rollback, flag off) first.
- ❌ Silent periods of 90 minutes → ✅ fixed update cadence, even with "no change".
- ❌ Postmortem names a person as the cause → ✅ systemic causes and contributing factors.
- ❌ Action items like "be more careful" or with no owner → ✅ specific, owned, dated, tracked.

## Output format

During an incident: respond with the immediate next actions (numbered, with suggested owners), the severity assessment and a ready-to-send status update. For process design: severity table, roles, escalation path and tooling. For postmortems: produce the full document using the sections above, with a timeline in UTC and an action-item table (action, type, owner, due date).

## References

- Google SRE Book: Managing Incidents and Postmortem Culture
- PagerDuty Incident Response documentation
- Atlassian Incident Management Handbook
- Incident Command System (FEMA) principles

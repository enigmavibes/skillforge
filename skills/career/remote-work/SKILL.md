---
name: remote-work
description: Make remote and distributed work effective — async-first communication, written documentation as the source of truth, explicit availability norms across time zones, protected focus time and deliberate human connection. Use when setting up a remote or hybrid team, writing communication guidelines, fixing meeting overload or slow async replies, or improving your own remote work habits.
license: MIT
metadata:
  title: Remote Work
  topic: remote-work
  tags: remote-work, async, distributed-teams, documentation, productivity, hybrid, communication
  version: 1.0.0
  author: enigmavibes
---

# Remote Work

Remote work fails when teams copy office habits onto video calls and Slack; it works when they deliberately shift to writing, async decisions, explicit norms and intentional connection. Help individuals and teams design how they communicate, document, schedule and stay human across distance and time zones.

## When to use

- Setting up or reorganizing a remote, distributed or hybrid team.
- Writing a team communication charter or "how we work" doc.
- Symptoms: meeting overload, endless Slack pings, decisions lost in chat, time-zone friction, isolation.
- An individual improving focus, boundaries and visibility while working remotely.

## When not to use

- Improving a specific meeting → use `effective-meetings`.
- General team leadership and direction → use `leading-a-team`.
- Recurring manager–report conversations → use `one-on-one-meetings`.
- Employment law, taxes or cross-border payroll for remote staff — general information only; recommend HR, an accountant or a lawyer.

## Workflow

1. **Assess the current state.** Team locations and overlap hours, meeting load per person per week, tools in use, where decisions are recorded, response-time pain points, a quick survey on focus time and connection.
2. **Write a communication charter** (1–2 pages): which channel for what, expected response times, working hours, how to signal availability, how decisions are made and recorded.
3. **Set up the documentation home:** a single wiki/handbook with owners, templates for proposals, decisions and project briefs.
4. **Rebalance sync vs. async:** audit recurring meetings, convert status meetings to written updates, keep sync for relationship, conflict and complex decisions.
5. **Protect focus:** team-wide focus blocks, notification norms, meeting-free days.
6. **Design connection:** rituals for social time, onboarding buddies, periodic in-person meetups if budget allows.
7. **Review every quarter** with the same survey and adjust the charter.

## Best practices

### Async-first communication

- **Default to writing, escalate to sync.** Start with a written message or doc; move to a call only if it's urgent, emotional, or after ~3 rounds of back-and-forth.
- **Write messages that stand alone:** context, the question, options, your recommendation, and the deadline. Avoid "Hi, got a minute?" — say what you need in the first message.
- **Match channel to urgency:** chat for quick questions (reply within ~4 working hours), tickets/docs for work and decisions (1–2 days), phone/pager only for real emergencies.
- **Use threads** and descriptive titles so others can follow without reading everything.
- **Record short videos** (2–5 min screen recordings) for walkthroughs and demos instead of scheduling a meeting.

### Documentation as source of truth

- **If it isn't written down, it didn't happen.** Decisions, plans, onboarding, processes and meeting outcomes live in the wiki, not in chat history.
- **Use templates:** proposal/RFC (context, options, recommendation), decision record (date, decision, owner, reasoning), project brief, weekly update.
- **Give every doc an owner and a "last reviewed" date;** stale docs erode trust in all docs.
- **Write handbook-style "how we work" pages** so new hires onboard without shadowing someone for weeks.

### Availability and time zones

- **Publish working hours and time zones** in profiles and a team calendar; respect them.
- **Define overlap hours** (ideally 2–4 hours) for sync needs; schedule recurring meetings only in those windows and rotate inconvenient slots fairly.
- **Use status and scheduled send** so messages arrive during the recipient's working hours.
- **Hand off explicitly across time zones** with end-of-day notes: what's done, what's blocked, what the next person should pick up.
- **No expectation of instant replies;** if something truly needs immediate response, define the escalation path.

### Focus

- **Protect deep-work blocks** (2–4 hours, several days a week) on calendars and honor them as you would a meeting.
- **Batch communication:** check chat at set times rather than continuously; turn off non-essential notifications.
- **Cap meetings** — a useful target is ≤ 30% of an individual contributor's week.
- **Set physical and time boundaries:** dedicated workspace if possible, a shutdown ritual, no work chat on phone after hours by default.

### Connection

- **Create space for informal talk:** optional virtual coffee pairings, a social channel, 5 minutes of non-work chat at the start of team meetings.
- **Celebrate publicly and specifically** in team channels.
- **Onboard with a buddy** for the first 30–60 days and a written 30/60/90 plan.
- **Meet in person periodically** (1–4 times a year) when feasible, focused on relationships and strategy, not status.
- **Watch for isolation:** declining participation, camera always off when it used to be on, slower replies — check in privately.

### Visibility (individuals)

- **Work out loud:** weekly written update (shipped, in progress, blocked, next) to your manager or team.
- **Make your work findable:** link docs, demos and decisions in shared spaces.

## Checklist

- [ ] Communication charter: channels, response times, hours, escalation.
- [ ] Single documentation home with owners and templates.
- [ ] Decisions recorded with date, owner and reasoning.
- [ ] Working hours and time zones visible; overlap window defined.
- [ ] Recurring meetings audited; status moved to async updates.
- [ ] Focus blocks protected; meeting load ≤ ~30% for ICs.
- [ ] Connection rituals and onboarding buddy in place.
- [ ] Quarterly pulse survey reviewed and acted on.

## Examples

### Message, before → after

- Before: "Hey, are you around? Quick question." (then waits 6 hours for a reply across time zones)
- After: "Hi Ana — for the pricing page launch: should the annual plan show the monthly equivalent ($8/mo) or the total ($96/yr)? I recommend monthly equivalent (matches competitors, A/B test from March favored it by 7%). If I don't hear back by Thursday 12:00 UTC, I'll go with monthly equivalent."

### Communication charter excerpt

| Need | Channel | Expected response |
|---|---|---|
| Production incident | Pager + #incidents | Immediate (on-call) |
| Blocking question | Direct message | Within 4 working hours |
| Non-blocking question | Team channel thread | Within 1 working day |
| Proposal / decision | RFC doc + link in channel | Comments within 3 working days |
| Status | Weekly written update | Read by Monday noon |

### End-of-day handoff (across time zones)

"Done: API pagination merged. In progress: retry logic — branch `retry-backoff`, tests failing on timeout case. Blocked: need prod read access (requested in ticket #412). Next for you: review PR #889 when you start."

## Anti-patterns

- ❌ Recreating the office on video all day → ✅ async by default, sync by exception.
- ❌ "Hi" then waiting → ✅ complete, standalone messages with deadlines.
- ❌ Decisions buried in chat → ✅ decision records in the wiki.
- ❌ Always-on expectations → ✅ published hours and response-time norms.
- ❌ Meetings always at one time zone's convenience → ✅ rotating inconvenient slots.
- ❌ Zero social contact → ✅ deliberate connection rituals.
- ❌ Measuring presence (green dots) → ✅ measuring outcomes.

## Output format

For teams: produce a communication charter (channel table, hours, response times, escalation, decision process), a meeting audit with keep/convert/kill recommendations, and documentation templates. For individuals: give a weekly routine (focus blocks, communication batches, update template, shutdown ritual). Keep everything in copy-ready Markdown.

## References

- GitLab Remote Work Handbook
- "Remote: Office Not Required" (Jason Fried & David Heinemeier Hansson)
- Basecamp's "Shape Up" and writing-first culture
- "Deep Work" (Cal Newport)

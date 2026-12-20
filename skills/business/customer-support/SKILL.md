---
name: customer-support
description: Write empathetic, accurate support replies and run support well — triage by severity, macros that sound human, clean escalations, de-escalation of angry customers, and turning tickets into product insight. Use when answering customer tickets, writing macros or help-center articles, designing a triage/SLA process, or handling an upset customer.
license: MIT
metadata:
  title: Customer Support
  topic: support
  tags: customer-support, customer-service, tickets, triage, escalation, macros, cx
  version: 1.0.0
  author: enigmavibes
---

# Customer Support

Great support resolves the customer's problem on the first reply whenever possible, makes them feel understood, and tells them exactly what happens next. Be accurate before being fast: a wrong answer costs more than a slow one. Every ticket is also data — capture it so the product improves and the same ticket stops coming back.

## When to use

- Drafting a reply to a support ticket, chat, review or social complaint.
- Handling an angry, confused or churning customer.
- Writing or auditing macros/saved replies and help-center articles.
- Designing triage, severity levels, SLAs and escalation paths.
- Summarizing tickets into themes for product and engineering.

## When not to use

- Generic email craft → use `effective-emails`.
- Sales conversations with prospects → use `consultative-selling`.
- Incident command for outages → use incident-response practices (this skill covers customer communication during them).

## Workflow

1. **Read the whole ticket and history.** Previous replies, account plan, recent incidents, what they already tried. Never ask for information already given.
2. **Identify the real need.** The question asked vs the goal behind it ("How do I export?" may mean "I'm leaving" or "My boss needs a report by 5 pm").
3. **Triage.** Category, severity, customer impact, SLA, and whether it's a known issue.
4. **Verify before answering.** Reproduce, check docs, logs or status page. If unsure, say what you're checking and when you'll update.
5. **Write the reply** using the structure below.
6. **Escalate cleanly** if needed, with a complete handoff note.
7. **Set and keep the next touchpoint.** Follow up before the customer has to chase.
8. **Close the loop:** tag the ticket, link the bug/feature request, update the macro or article if it was missing or wrong.

## Best practices

### Reply structure

- **Acknowledge specifically (one sentence).** "Being locked out the day before payroll is stressful" — not "We apologize for any inconvenience".
- **Answer or resolve next.** Lead with the fix or the direct answer.
- **Give steps as a numbered list**, one action per step, with exact button names in bold and links to the precise article section.
- **State what happens next and when.** "I've escalated to engineering; I'll update you by 16:00 CET tomorrow even if there's no fix yet."
- **Close with a single, specific offer** ("If step 3 shows an error, reply with a screenshot and I'll take it from there.") — not "Let me know if you have any other questions!!".
- **Match the customer's language and formality;** mirror their terms rather than internal jargon.

### Empathy without fluff

- **Apologize for the impact, own your part.** "I'm sorry — our update caused this" when true. Don't over-apologize for things that aren't errors.
- **Never blame the customer,** even when it's user error; reframe ("That setting is easy to miss — here's where it lives").
- **Avoid hollow phrases:** "Your call is important to us", "As per my last email", "Unfortunately, that's our policy".
- **Say what you can do before what you can't.** "I can't refund the annual plan, but I can switch you to monthly from today and credit the unused 3 months."

### Triage and severity

- **Define severities with examples:**
  - **Sev 1 / Urgent:** service down, data loss, security issue, many customers or a key account blocked → page on-call, first response ≤1 h, updates every 1–2 h.
  - **Sev 2 / High:** major feature broken, no workaround → first response ≤4 business hours.
  - **Sev 3 / Normal:** issue with workaround, how-to questions → ≤1 business day.
  - **Sev 4 / Low:** feature requests, feedback → ≤2–3 business days.
- **Prioritize by impact × urgency,** not by who shouts loudest. Tag VIP/at-risk accounts, but keep the scale honest.
- **Detect spikes:** 3+ similar tickets in an hour → suspect an incident and alert engineering.

### Macros done right

- **Macros are starting points, never final text.** Always personalize the first line and remove irrelevant parts.
- **One macro per intent,** with tags and an owner; review quarterly; retire unused ones.
- **Write macros in plain, warm language**, with placeholders like `{{first_name}}` and `[specific detail]` that force personalization.
- **Link to the help center** instead of pasting long instructions — and keep the article updated.

### Escalation

- **Escalate when:** you can't reproduce, a bug is confirmed, security/privacy is involved, legal threats, refunds above your authority, or the customer asks for a manager after you've tried.
- **Handoff note includes:** customer and plan, summary in 2–3 lines, steps to reproduce, what was tried, impact, urgency, links (logs, screenshots, ticket IDs). The next person should not need to re-ask the customer anything.
- **Tell the customer who has it and when they'll hear back** — escalation is not a black hole.

### De-escalation

- **Let them vent; respond to the feeling, then the facts.**
- **Don't argue about tone; don't mirror heat.** Short, calm sentences.
- **Offer control:** two concrete options rather than one take-it-or-leave-it.
- **Move to a call** when written back-and-forth exceeds 3 rounds without progress.
- **Abuse policy:** you may end conversations involving threats or harassment; follow the company policy and document.

### Feeding product

- **Tag every ticket** with a consistent taxonomy (area → issue type → root cause).
- **Send a weekly/monthly insight report:** top 5 drivers by volume and by revenue impact, trends, verbatim quotes, suggested fixes (docs, UX, bug).
- **Link tickets to bug/feature issues** and notify customers when shipped.
- **Track:** first-response time, time to resolution, first-contact resolution, CSAT, reopen rate, contacts per 1,000 users.

## Checklist

- [ ] Read full history; didn't ask for anything already provided.
- [ ] Real need identified; severity and SLA set.
- [ ] Answer verified (reproduced, docs or logs checked).
- [ ] Reply opens with specific acknowledgement, then the answer.
- [ ] Steps numbered, precise, with links.
- [ ] Next step and timing stated; follow-up scheduled.
- [ ] No blame, no jargon, no hollow phrases; macro personalized.
- [ ] Escalation note complete if escalated.
- [ ] Ticket tagged and linked to product issues.

## Examples

### Before

> Hello, we apologize for any inconvenience. Please clear your cache and try again. Let us know if you have any other questions.

### After

> Hi Amira — sorry you got stuck on the invoice page right at month-end. This is a known bug since yesterday's update affecting Safari; our engineers are on it.
>
> Two ways to get your invoices out today:
> 1. Open the page in Chrome or Firefox — it works there.
> 2. Or go to **Billing → Exports → All invoices (CSV/PDF)** to download them in one go.
>
> I'll email you as soon as the Safari fix ships (expected Thursday). If neither option works, reply with a screenshot and I'll export them for you myself.

### Escalation note

> **Acct:** Northwind (Business, 120 seats, renewal in 30 days). **Sev 2.**
> **Issue:** SSO login fails with error `SAML-403` for all users since 09:10 CET.
> **Repro:** fresh browser → login via Okta → 403. IdP metadata unchanged per customer.
> **Tried:** cache clear, new metadata upload — no change.
> **Impact:** whole team blocked; customer asked for a callback.
> **Links:** ticket #48213, HAR file attached, log query link.

## Anti-patterns

- ❌ Copy-paste macro with the wrong name or irrelevant paragraphs → ✅ personalized first line, trimmed macro.
- ❌ "Clear your cache" as a reflex → ✅ diagnose first.
- ❌ Closing tickets without confirmation of resolution → ✅ confirm or set auto-close with a clear note.
- ❌ Promising dates engineering hasn't committed to → ✅ promise update times, not fix times.
- ❌ Escalating with "customer has an issue, pls help" → ✅ complete handoff note.
- ❌ Hiding behind policy → ✅ explain the reason and offer the best alternative.

## Output format

Provide the reply ready to send (greeting, body, sign-off placeholder `[Agent name]`), with `[VERIFY: …]` for any fact you couldn't confirm. Optionally add an internal note: severity, tags, and whether to escalate (with the handoff note). For macros, give the macro text with placeholders plus usage notes. For insight reports, a table of themes × volume × impact with recommended actions.

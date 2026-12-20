---
name: user-interviews
description: Plan, run and synthesize user interviews that produce trustworthy insights - clear research questions, targeted recruiting, non-leading story-based questions, active listening, and synthesis from notes to themes to decisions. Use when preparing a discovery study, writing an interview guide, reviewing questions for bias, or turning interview notes into insights.
license: MIT
metadata:
  title: User Interviews
  topic: user-research
  tags: user-research, interviews, discovery, synthesis, ux-research, jobs-to-be-done, recruiting
  version: 1.0.0
  author: enigmavibes
---

# User Interviews

Help the user learn what people actually do, need and struggle with — not what they say they might want. Good interviews ask about specific past behavior, stay curious instead of pitching, and end in insights that change a decision. The skill covers the whole cycle: plan → recruit → guide → conduct → synthesize → share.

## When to use

- Starting discovery for a new product, feature or market.
- Writing or reviewing an interview guide or screener.
- Preparing to interview customers about churn, onboarding, pricing or a workflow.
- Turning a pile of notes or transcripts into themes, insights and recommendations.
- Coaching a team that "talks to users" but keeps hearing what it wants to hear.

## When not to use

- Testing whether a specific UI works → run a usability test (task-based), not an interview.
- Measuring how many people have a problem → use a survey or analytics after interviews reveal the problem.
- Copy for the product itself → `ux-writing`.

## Workflow

1. **Define the decision and research questions.** "What decision will this research inform?" Then 3–5 research questions (what *we* want to learn) — these are not the questions you ask participants.
2. **Choose participants.** Define the behavior that qualifies (e.g., "exported payroll data manually in the last 30 days"), not demographics alone. Include edge segments (churned users, competitor users, power users).
3. **Recruit and screen.** 5–8 interviews per distinct segment usually reveal the main patterns; stop when new sessions add little. Write a behavioral screener with disqualifying answers hidden. Plan incentives (typically €50–150 per hour for consumers, more for specialists) and consent.
4. **Write the guide.** Warm-up, context, story-based core questions, deep dives, wrap-up. 45–60 min sessions with no more than ~10 core questions.
5. **Pilot once** with a colleague or friendly participant; fix confusing or leading questions.
6. **Conduct:** one interviewer, one note-taker; record with consent; follow the participant's story, use the guide as a checklist, not a script.
7. **Debrief within 30 minutes** after each session: top surprises, quotes, updates to the guide.
8. **Synthesize** (see below) and **share** insights tied to the original decision.

## Best practices

### Questions

- **Ask about the past, not the future or hypotheticals.** "Tell me about the last time you…" beats "Would you use…?" People are bad predictors of their own behavior and generous with compliments.
- **Open, non-leading wording:** "How did you decide…?", "What happened next?", "What was hard about that?" Avoid "Don't you think…", "How much do you love…", and yes/no questions.
- **Never pitch or show your solution in a discovery interview.** If you must get reactions to a concept, do it at the very end, labeled as such, and discount compliments.
- **Dig into specifics:** "Can you show me?", "Walk me through what you did step by step", "What did you do instead?", "What did that cost you?"
- **Look for evidence of commitment:** workarounds, money or time already spent, spreadsheets, complaints — these signal real pain more than stated interest.
- **Ask one question at a time** and allow silence (count to 5) — participants often add the most valuable detail after a pause.

### Listening and moderation

- **Talk less than 20 % of the time.** Mirror their words, ask "Tell me more about that", summarize to check understanding.
- **Stay neutral:** acknowledge ("That makes sense") rather than validate opinions or defend the product.
- **Follow emotion:** frustration, surprise, embarrassment and workarounds deserve follow-ups ("You sighed — what's behind that?").
- **Separate observation from interpretation** in notes: what they said/did vs. what you think it means.
- **Remote by default** is fine; use screen share for workflows. In-context (field) visits reveal environment and tools people forget to mention.

### Ethics and logistics

- **Informed consent** for recording and use of data; explain anonymization; let participants stop anytime.
- **Store recordings securely,** limit access, delete per your retention policy (GDPR/CCPA apply).
- **Do not interview your friends or only your happiest customers** — selection bias.
- **Pay incentives promptly** and never tie them to giving positive answers.

### Synthesis

- **Atomize:** break notes into single observations (one sticky / row each) with participant ID and a verbatim quote when possible.
- **Cluster bottom-up** (affinity mapping) into themes; name clusters as user-centric statements ("Managers don't trust auto-calculated totals"), not categories ("Trust").
- **Write insights as: observation + why it matters + implication.** Rate confidence by how many participants and segments it spans.
- **Separate needs, pains, behaviors and quotes;** map to jobs-to-be-done or a journey if useful.
- **Look for contradictions and outliers** — they often reveal segments.
- **Tie each insight to the decision** and propose next steps (design changes, experiments, follow-up research).

## Checklist

- [ ] Decision and 3–5 research questions written before any participant question.
- [ ] Behavioral screener; target segments include non-users or churned users.
- [ ] 5–8 sessions per segment planned; incentives and consent ready.
- [ ] Guide uses past-behavior, open, non-leading questions; no solution pitch.
- [ ] Guide piloted; sessions recorded with consent; note-taker assigned.
- [ ] Debrief after each session; guide updated if needed.
- [ ] Synthesis from atomic notes to themes to insights with evidence counts.
- [ ] Findings shared with quotes, confidence level and recommended actions.

## Examples

### Before: leading, hypothetical guide

1. Would you use an app that automates expense reports?
2. Don't you find expense reports annoying?
3. How much would you pay for it?
4. Do you like our new dashboard design?

### After: story-based guide (finance managers at SMEs)

**Warm-up (5 min):** "Tell me about your role and a typical week."
**Context (10 min):** "Walk me through the last month-end close. Where did you start?"
**Core (30 min):**
- "Tell me about the last time an expense report held up the close. What happened?"
- "What did you do to fix it? Who else was involved?"
- "What tools or files did you use? Can you show me the spreadsheet?"
- "What have you tried to make this easier? What happened with that?"
- "If you had a magic wand for that part, what would change?" (only to explore priorities, discounted)
**Wrap-up (5 min):** "Is there anything I should have asked but didn't? Who else should I talk to?"

### Insight write-up

> **Insight:** Finance managers re-check every auto-categorized expense because one past error led to an audit finding (6 of 8 participants, both SME segments).
> **Evidence:** "I just can't sign off on numbers I didn't see." — P3; four participants kept a parallel spreadsheet.
> **Implication:** Accuracy alone won't drive adoption; visible audit trails and exception-only review may.
> **Confidence:** High. **Next step:** prototype "review only flagged items" and test with 5 managers.

## Anti-patterns

- ❌ "Would you use / buy…?" → ✅ "Tell me about the last time…"
- ❌ Pitching the product mid-interview → ✅ learn first; concept reactions only at the end.
- ❌ Interviewing whoever is easy (friends, colleagues) → ✅ screen for the target behavior.
- ❌ A rigid 30-question script → ✅ ~10 core questions, follow the story.
- ❌ Counting feature requests as insights → ✅ uncover the underlying need and context.
- ❌ Synthesis done alone from memory → ✅ atomic notes, team affinity mapping.
- ❌ A 60-page report nobody reads → ✅ 5–7 key insights tied to decisions, with quotes.

## Output format

For planning: the decision, research questions, participant criteria and screener, session plan, and the interview guide with timings. For question reviews: each problematic question, why it biases answers, and the rewrite. For synthesis: a ranked list of insights (statement · evidence count · representative quote · implication · confidence), followed by recommended next steps and open questions.

## References

- "The Mom Test" (Rob Fitzpatrick)
- "Interviewing Users" (Steve Portigal)
- "Just Enough Research" (Erika Hall)
- "Continuous Discovery Habits" (Teresa Torres)
- Nielsen Norman Group articles on user interviews and affinity diagramming

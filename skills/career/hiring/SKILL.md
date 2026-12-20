---
name: hiring
description: Run a fair, predictive hiring process — role scorecards, structured interviews with rubrics, realistic work samples, bias reduction, calibrated debriefs, respectful candidate experience and closing offers. Use when opening a role, writing a job description, designing an interview loop, writing interview questions, running a debrief, or improving offer acceptance.
license: MIT
metadata:
  title: Hiring
  topic: hiring
  tags: hiring, recruiting, interviews, scorecards, bias, candidate-experience, management
  version: 1.0.0
  author: enigmavibes
---

# Hiring

Hiring is the highest-leverage decision a manager makes, and unstructured interviews are barely better than chance at predicting performance. Help the user define what success looks like before meeting anyone, measure it consistently with structured interviews and work samples, decide with evidence instead of gut feel, and treat every candidate well — including the ones who don't get the offer.

## When to use

- Opening a new role or backfilling one.
- Writing a job description or role scorecard.
- Designing an interview loop, questions, rubrics or a take-home.
- Training interviewers or running a hiring debrief.
- Improving candidate experience, pipeline diversity or offer acceptance.

## When not to use

- Candidate-side interview prep → use `behavioral-interviews` or `technical-interviews`.
- Onboarding and leading the team after hire → use `leading-a-team`.
- Employment law, visas, contracts and compensation benchmarks are jurisdiction-specific — this is general information, not legal advice; recommend HR or an employment lawyer.

## Workflow

1. **Write the scorecard first.** Mission of the role (one sentence), 3–5 outcomes expected in the first 12 months, and 4–6 competencies (skills and behaviors) needed to deliver them. Agree it with stakeholders before writing the job post.
2. **Write the job description from the scorecard:** outcomes and real work over buzzwords, must-haves vs. nice-to-haves (keep must-haves ≤ 5), salary range, location/remote policy, process overview.
3. **Design the loop:** map each competency to exactly one or two interview stages. Typical: recruiter screen (30 min) → hiring manager screen (45 min) → work sample → 2–4 structured interviews → debrief. Keep total candidate time ≤ 5–6 hours.
4. **Write questions and rubrics:** for each competency, a standard question, probes, and a 1–4 rating rubric with behavioral anchors.
5. **Train interviewers:** rubric usage, note-taking, legal no-go questions, bias awareness, selling the role.
6. **Collect independent feedback:** each interviewer submits scores and evidence before seeing others'.
7. **Debrief by competency,** with evidence, then decide against the bar — not against other candidates in the pipeline.
8. **Close:** fast offer, personal call, address the candidate's decision criteria, references if used.
9. **Review the funnel quarterly:** source → screen → onsite → offer → acceptance rates, time-to-hire, candidate feedback, and demographics where lawful.

## Best practices

### Scorecards and job posts

- **Define outcomes, not pedigree.** "Reduce infra cost by 20% in year one" predicts better than "10 years experience, top-tier university".
- **Cut the must-have list.** Long requirement lists disproportionately deter qualified candidates who don't match every line.
- **Publish the salary range** and process steps — required in a growing number of jurisdictions and improves applicant quality.
- **Use inclusive, plain language;** avoid "rockstar", "ninja", "work hard play hard".

### Structured interviews

- **Ask every candidate the same core questions in the same order,** scored on the same rubric. Structured interviews are among the most predictive and fair methods in selection research.
- **Mix behavioral ("Tell me about a time…") and situational ("What would you do if…") questions** tied to scorecard competencies.
- **Anchor rubrics with behaviors:** 1 = no evidence / concerning, 2 = partial, 3 = meets bar with clear examples, 4 = exceeds, with specific signals for each level.
- **Take notes on evidence (what they said and did),** not impressions ("seemed smart").
- **One competency, one owner:** avoid five interviewers all asking about "culture fit".

### Work samples

- **Simulate real work:** debug a realistic codebase, review a PR, write a short strategy memo, handle a mock customer escalation, design a feature.
- **Keep take-homes ≤ 2–4 hours** and say so; offer a live alternative; consider paying for longer exercises.
- **Score against a pre-written rubric** before discussing the candidate with anyone.
- **Never use unpaid real work** from candidates in production.

### Reducing bias

- **Replace "culture fit" with "values alignment" and "culture add"** defined in observable behaviors.
- **Diverse interview panels** and diverse sourcing channels widen the pipeline.
- **Submit feedback independently** before the debrief to prevent anchoring on the most senior voice.
- **Blind early screens** where practical (remove names, photos, schools for the first pass).
- **Avoid unlawful or irrelevant questions:** age, family plans, religion, health, nationality, marital status.
- **Watch for the halo effect** (one strong trait colors everything) and **similarity bias** (liking people like you).

### Candidate experience

- **Respond to every applicant,** even with a template rejection; never ghost after an interview.
- **Set expectations:** stages, who they'll meet, timeline, what to prepare.
- **Move fast:** aim for < 3 weeks from first interview to offer; strong candidates are off the market in 10–14 days.
- **Leave time for their questions** in every interview (≥ 10 min).
- **Give brief, useful feedback** to rejected finalists when policy allows.

### Closing

- **Learn decision criteria early:** "What would make this the obvious choice for you?" Revisit it at offer.
- **Offer by phone/video first,** then in writing within 24 hours; be enthusiastic and specific about why you want them.
- **Connect them with future teammates** and answer concerns about growth, team, manager.
- **Give a reasonable deadline (3–7 days),** not exploding offers.

## Checklist

- [ ] Scorecard with mission, outcomes and competencies agreed.
- [ ] Job post lists ≤ 5 must-haves, salary range and process.
- [ ] Each competency assessed by a specific stage with a rubric.
- [ ] Work sample realistic and ≤ 4 hours.
- [ ] Interviewers trained; questions standardized.
- [ ] Feedback submitted independently before debrief.
- [ ] Decision made against the bar with evidence per competency.
- [ ] Every candidate gets a response; time-to-offer < 3 weeks.
- [ ] Funnel metrics and candidate feedback reviewed quarterly.

## Examples

### Scorecard (Senior Backend Engineer)

- **Mission:** Make our order pipeline reliable and scalable as volume triples.
- **Outcomes (12 months):** p99 order processing < 2 s; zero data-loss incidents; mentor 2 mid-level engineers; lead the queue migration.
- **Competencies:** distributed systems design; code quality and testing; incident ownership; written communication; mentoring.

### Rubric for "incident ownership"

Question: "Tell me about the most serious production incident you were involved in." Probes: your role? how detected? decisions under pressure? what changed after?
- 1 — Vague, blames others, no follow-up actions.
- 2 — Participated, limited personal decisions, generic lessons.
- 3 — Led part of the response, clear decisions, concrete prevention changes shipped.
- 4 — Led response and postmortem, changed systems or processes across teams, measurable reduction in recurrence.

### Debrief format

For each competency: each interviewer reads their score and evidence (no discussion until all have spoken) → discuss gaps or conflicts → hiring manager decides hire/no-hire against the bar and records reasoning.

## Anti-patterns

- ❌ Unstructured "let's chat" interviews → ✅ same questions, rubrics, evidence.
- ❌ Brain teasers and trivia → ✅ job-relevant work samples.
- ❌ "Culture fit" as a veto → ✅ defined values and behaviors.
- ❌ Group discussion before independent feedback → ✅ written scores first.
- ❌ 8-hour take-homes → ✅ ≤ 4 hours or paid.
- ❌ Ghosting candidates → ✅ timely responses at every stage.
- ❌ Hiring the best of a weak pipeline → ✅ hire against the bar or keep searching.

## Output format

For a new role: produce the scorecard, job post, loop plan (stage · competency · interviewer · duration) and question bank with rubrics. For debriefs: produce a competency-by-evidence table and recommendation. For candidate communications: draft the emails (invite, rejection, offer) in a warm, concise tone. Flag any legal or compensation questions for HR review.

## References

- "Who: The A Method for Hiring" (Geoff Smart & Randy Street) — scorecards
- Schmidt & Hunter meta-analysis on predictive validity of selection methods
- Google re:Work — structured interviewing guides
- "Work Rules!" (Laszlo Bock)

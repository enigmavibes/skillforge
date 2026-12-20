---
name: resume
description: Write, rewrite and review resumes that win interviews with impact bullets (action + scope + metric), honest tailoring to a job post and ATS-safe formatting. Use when drafting or critiquing a resume or CV, tailoring it to a role, converting duties into achievements, or restructuring for a career stage or switch.
license: MIT
metadata:
  title: Resume Writing
  topic: resume
  tags: resume, cv, job-search, ats, career, achievements, portfolio
  version: 1.0.0
  author: enigmavibes
---

# Resume Writing

A resume is a marketing document with one job: earn a 6–10 second skim a "yes, interview this person". Help the user turn what they did into evidence of what they can do for the next employer — specific, quantified, truthful and easy to scan by both a human and an applicant tracking system (ATS).

## When to use

- Writing a first resume or rebuilding an outdated one.
- Turning a list of responsibilities into achievement bullets.
- Tailoring a resume to a specific job description.
- Reviewing a resume and giving prioritized, line-level feedback.
- Restructuring for a change: new grad, career switch, return after a gap, move into management, senior/executive level.

## When not to use

- Preparing to tell the stories behind the bullets → use `behavioral-interviews`.
- Coding or system design interview prep → use `technical-interviews`.
- Online presence, LinkedIn headline and portfolio strategy beyond the document → use `personal-branding`.
- Getting referrals and introductions → use `professional-networking`.

## Workflow

1. **Collect raw material.** Target role(s) and 1–3 real job posts; current resume or a brain dump; for each role: team size, scope, tools, projects, results, numbers (even approximate), awards, promotions.
2. **Extract the target's requirements.** From the job posts list the top 8–12 skills and outcomes that repeat, and the seniority signals (ownership, scale, leadership). This is the scoring rubric for every line.
3. **Choose the structure** by career stage (see Best practices). Default: reverse-chronological, one page under ~8 years of experience, two pages max beyond.
4. **Draft bullets with the impact formula:** strong verb + what you did + scope/how + measurable result. Mine for numbers: money, time, %, volume, users, error rates, rank.
5. **Tailor honestly.** Reorder bullets so the most relevant come first, mirror the post's exact terms where they truthfully apply, cut what doesn't support the target.
6. **Format for ATS and humans.** Single column, standard headings, real text (no images of text), consistent dates, PDF unless the post asks for .docx.
7. **Review pass.** Run the checklist, read it aloud, check every claim is defensible in an interview, then do the 7-second test: what does a skim of the top third say?

## Best practices

### Bullets that prove impact

- **Lead with results, not duties.** "Responsible for onboarding" says nothing; "Redesigned onboarding, cutting time-to-first-value from 9 to 3 days" proves capability.
- **Quantify 60–80% of bullets.** If exact numbers are confidential, use ranges, ratios or relative change ("~40% faster", "top 5 of 60 reps"). Estimate honestly and be ready to explain the method.
- **Show scope.** Team size, budget, users, traffic, number of markets, revenue influenced. Scope is how a reader calibrates seniority.
- **Use varied, precise verbs.** Built, shipped, cut, grew, negotiated, automated, led, migrated. Avoid "helped", "worked on", "participated in" unless your role was genuinely minor — then say what your part was.
- **Keep bullets to 1–2 lines** and 3–6 bullets per recent role, 1–3 for older roles. Older than ~10–15 years can collapse into one line or an "Earlier experience" section.
- **Name the "so what" for non-numeric wins:** adopted by 4 teams, became the company standard, cited in a funding round, zero incidents since.

### Tailoring and ATS

- **Mirror the job post's vocabulary truthfully.** If the post says "stakeholder management" and you did it, use those words. Never add skills you can't discuss for 5 minutes.
- **Use standard section headings:** Experience, Education, Skills, Projects. Creative headings confuse parsers.
- **Avoid parse-breaking layouts:** tables, text boxes, multiple columns, headers/footers holding contact info, icons replacing words, skill-level bars.
- **Put a Skills section near the top for technical roles,** grouped (Languages, Frameworks, Cloud, Tools) — no proficiency percentages.
- **Keep one master resume** with every bullet ever written and generate a tailored version per application (10–15 minutes of reordering, not a rewrite).

### Structure by career stage

- **Student / new grad:** Education first (GPA only if ≥ 3.5 or equivalent), then Projects, Internships, relevant activities. Projects get impact bullets too: users, stars, performance, what you learned shipping it.
- **Early career (1–5 yrs):** Experience first, Skills, then Education condensed to one line each.
- **Senior IC / manager:** 2–3 line summary naming domain, scale and signature result; bullets emphasize ownership, cross-team influence, hiring and mentoring, business outcomes.
- **Career switcher:** Summary framing the pivot, a "Relevant Projects" section above Experience, and transferable bullets rewritten in the new field's language.
- **Gaps:** A one-line honest entry ("Career break — caregiving, 2024–2025; completed X certification") beats an unexplained hole.

### Links and proof

- **Include 1–3 high-signal links:** LinkedIn, GitHub/portfolio, a case study, a publication. Every link must work and lead to something polished — a dead GitHub is worse than none.
- **Make links readable as text** (github.com/name) so they survive printing and parsing.
- **Omit:** photo (in US/UK/CA markets), date of birth, marital status, full address (city + country is enough), "References available upon request", hobbies unless relevant or memorable.

### Honesty

- **Never fabricate titles, degrees, dates or numbers.** Background checks and reference calls catch them, and one exposed lie discredits every true line.
- **Use AI rewriting carefully:** polished but generic phrasing ("spearheaded synergies") reads as machine-written. Keep the user's concrete specifics.

## Checklist

- [ ] Top third states who the person is professionally and their strongest proof point.
- [ ] Every recent role has 3–6 bullets; most follow verb + action + result.
- [ ] At least 60% of bullets contain a number or concrete outcome.
- [ ] Bullets reordered so the job post's top requirements appear first.
- [ ] Key terms from the job post appear where truthfully applicable.
- [ ] Single column, standard headings, no tables/text boxes/graphics holding text.
- [ ] Consistent date format, tense (past for past roles, present for current), punctuation.
- [ ] Length: 1 page (< ~8 years), 2 pages max otherwise.
- [ ] Links work and lead to polished work.
- [ ] No typos (read aloud and backwards), file named `Firstname-Lastname-Resume.pdf`.
- [ ] Every claim is one the user can explain in depth in an interview.

## Examples

### Before → After bullets

- Before: "Responsible for managing social media accounts."
  After: "Grew Instagram from 4k to 27k followers in 10 months with a 3-post/week video series; social became the #2 source of trial sign-ups."
- Before: "Worked on the backend team on performance."
  After: "Cut p95 API latency from 820 ms to 190 ms by adding Redis caching and rewriting 6 N+1 queries, unblocking the enterprise launch."
- Before: "Managed a team of customer support agents."
  After: "Led 9 support agents across 2 time zones; raised CSAT from 82% to 93% and cut first-response time 60% by introducing macros and a triage rota."
- Before (student): "Made a website for a class."
  After: "Built a course-planning web app (React, Supabase) used by 400+ students in its first semester; 4.7/5 average feedback."

### Tailoring pass

Job post emphasizes: "experimentation", "SQL", "cross-functional". The user has a bullet buried as #5 about running A/B tests with the growth team. Move it to #1 of the current role, rewrite as "Ran 14 A/B tests with design and engineering (SQL analysis in BigQuery); 4 winners lifted checkout conversion 11%" — same facts, now matching three requirements.

## Anti-patterns

- ❌ Duty lists copied from the job description → ✅ achievements with outcomes.
- ❌ "Results-driven team player with excellent communication skills" → ✅ a summary with a domain, scale and one proof point — or no summary.
- ❌ Two-column designer template with skill bars → ✅ clean single column that parses.
- ❌ Same resume sent to 200 jobs → ✅ master resume + 10-minute tailoring per serious application.
- ❌ Keyword stuffing in white text → ✅ honest keyword alignment; recruiters see the text.
- ❌ Inflated numbers the user can't explain → ✅ conservative, defensible estimates.
- ❌ Three pages for 4 years of experience → ✅ one page, ruthless cuts.

## Output format

When writing: deliver the full resume in clean Markdown (ready to paste into a doc), then a short list of placeholders the user must fill (e.g. `[X%]`) with questions to recover missing numbers. When reviewing: start with a 2-line overall verdict, then findings ordered by impact (positioning → bullets → structure → formatting → typos), each with the original line and a rewritten version. When tailoring: show the job post's top requirements and where each is now evidenced.

## References

- Laszlo Bock's "X-Y-Z" formula (accomplished X as measured by Y by doing Z)
- Recruiter eye-tracking studies (Ladders) on resume skim time
- "Cracking the Coding Interview" resume chapter (technical roles)

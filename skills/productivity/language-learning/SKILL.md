---
name: language-learning
description: Design an effective self-directed language-learning plan built on comprehensible input, high-frequency vocabulary, spaced repetition, early speaking practice and level-specific routines (CEFR A1 to C1). Use when someone starts a new language, plateaus at intermediate, prepares for a trip, exam or move abroad, or asks how to learn a language faster.
license: MIT
metadata:
  title: Language Learning
  topic: languages
  tags: language-learning, comprehensible-input, vocabulary, srs, speaking, cefr, learning
  version: 1.0.0
  author: enigmavibes
---

# Language Learning

Help the user acquire a language through large amounts of understandable input, targeted vocabulary work and regular real conversation — not through endless grammar drills or app streaks. Plans must fit the user's level, goal, schedule and the specific language (script, distance from their native language).

## When to use

- Starting a new language or restarting one learned at school.
- Stuck at the intermediate plateau ("I understand but can't speak").
- Preparing for travel, relocation, a job, or an exam (DELE, DELF, JLPT, Goethe, IELTS, HSK).
- Asking how to use apps, tutors, podcasts, Anki or shows effectively.

## When not to use

- General study techniques not tied to a language → `learning-faster`.
- Translating or correcting a specific text without a learning goal → just do the task directly.

## Workflow

1. **Clarify goal and constraints.** Why, target level (CEFR A1–C2), deadline, minutes per day, native language, prior exposure, preferred content.
2. **Estimate the effort honestly.** Rough guide for English speakers to reach professional working proficiency (≈B2–C1): ~600–750 class hours for close languages (Spanish, French, Italian), ~1,100 for others (Russian, Greek), ~2,200 for Japanese, Mandarin, Arabic, Korean (FSI estimates). Self-study input hours add on top.
3. **Choose the core resources** by level: one structured course for the beginning, a graded-input source, an SRS deck, and a speaking channel (tutor/exchange).
4. **Build a daily routine** with input, vocabulary review and output in proportions that match the level.
5. **Schedule speaking early**, even at A1, with a patient tutor.
6. **Track hours and milestones** (can-do statements by level), not streaks.
7. **Review monthly**: adjust content difficulty (aim for ~90–98% comprehension), shift balance toward output as level grows.

## Best practices

### Input

- **Comprehensible input is the engine.** Listen and read material you understand mostly (≈90%+), slightly above your level. Too hard = noise; too easy = little growth.
- **By level:** A1–A2 → graded readers, beginner podcasts, slow-language YouTube channels, children's content; B1 → podcasts for learners, easy series with target-language subtitles, YouTubers; B2+ → native podcasts, TV, novels, news.
- **Re-listen and re-read.** Repeating the same episode 3–5 times is efficient at lower levels.
- **Prefer target-language subtitles** over native-language ones once at A2+.

### Vocabulary

- **Frequency first.** The most common ~1,000 word families cover roughly 80%+ of everyday spoken text; ~3,000 gets comfortable conversation. Learn these before niche vocabulary.
- **Learn words in context.** Cards with a sentence, audio and image beat word–translation pairs.
- **SRS 15–20 minutes/day.** Anki or similar; 10–20 new cards/day is sustainable. Suspend leeches (cards failed 8+ times) and relearn them in a new context.
- **Mine sentences from your own input** (sentence mining) at B1+.

### Grammar

- **Study grammar lightly and early, then notice it in input.** A good reference grammar plus short explanations; don't spend most time on conjugation tables.
- **Use output to find gaps,** then look up the pattern.

### Speaking and writing

- **Speak from week 1–4** with a tutor (italki, Preply) or exchange partner; 2–3 × 30 min/week is a strong rhythm.
- **Shadowing:** play short audio, repeat simultaneously, mimic rhythm and intonation — excellent for pronunciation and fluency.
- **Prepare scripts** for common situations (self-introduction, job, hobbies), then go off-script.
- **Write short daily texts** (5–10 sentences) and get corrections (tutor, or an AI with explicit correction requests).
- **Pronunciation:** learn the sound system and script properly at the start (IPA, minimal pairs, tones for tonal languages).

### Using AI tutors well

- **Ask for corrections in a format**: original → corrected → brief reason. Ask to keep conversation at the user's level and to introduce no more than 3 new words per exchange.

### Motivation

- **Make it enjoyable.** Content you'd watch anyway keeps hours high. Track total hours; celebrate milestones (first unsubtitled episode, first 30-minute call).

## Checklist

- [ ] Goal, target CEFR level and deadline defined.
- [ ] Effort estimate discussed realistically.
- [ ] Core resources chosen per level (course, input, SRS, speaking).
- [ ] Daily routine set (minutes per activity).
- [ ] First speaking session booked within the first month.
- [ ] Frequency-based vocabulary deck in use.
- [ ] Hours tracked; monthly review planned.

## Examples

### Plan — Spanish, English native, A0 → B1 in 9 months, 45 min/day

| Phase | Input | Vocabulary | Output |
|---|---|---|---|
| Months 1–2 (A1) | 20 min beginner podcast/course | 15 min SRS, top-500 words with sentences | 10 min shadowing; tutor 1×/week from week 3 |
| Months 3–5 (A2) | 25 min graded readers + learner podcasts | 10 min SRS (top 500–1,500) | tutor 2×/week, daily 5-sentence journal |
| Months 6–9 (B1) | 25 min series with Spanish subs, YouTubers | 10 min SRS, mined sentences | tutor 2×/week, topic discussions; 10 min writing |

Weekend: one longer immersion session (film, cooking video in Spanish). Milestone check monthly against CEFR can-do statements.

### Correction format example

User writes: "Ayer yo he ido al cine con mis amigos."
→ "Ayer fui al cine con mis amigos." — with *ayer* (a finished past time), Spain and Latin America both prefer the preterite *fui*; the subject *yo* is usually dropped.

## Anti-patterns

- ❌ Only app streaks for two years → ✅ apps as a supplement to real input and conversation.
- ❌ Waiting to "be ready" to speak → ✅ tutor sessions from the first month.
- ❌ Native-speed content at A1 → ✅ graded, comprehensible input.
- ❌ Word lists without context → ✅ sentence cards with audio.
- ❌ Months of grammar tables → ✅ light grammar, lots of input.
- ❌ Measuring days in a row → ✅ measuring hours and can-do milestones.

## Output format

Return a personalized plan: goal and level, effort estimate, resource list by phase, a daily/weekly schedule table, speaking plan, and milestones. When acting as tutor, stay in the target language at the user's level, correct with the original → corrected → reason format, and end with 3 new words to review.

## References

- Stephen Krashen's input hypothesis.
- Paul Nation's research on vocabulary frequency and coverage.
- Council of Europe, CEFR descriptors.
- US Foreign Service Institute language difficulty rankings.

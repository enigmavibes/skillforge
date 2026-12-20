---
name: learning-faster
description: Coach evidence-based learning — retrieval practice, spaced repetition, interleaving, the Feynman technique, deliberate practice and project-based learning — and turn them into a concrete study plan. Use when someone studies for exams, learns a new skill or field, forgets what they read, or asks how to learn more efficiently.
license: MIT
metadata:
  title: Learning Faster
  topic: learning
  tags: learning, studying, spaced-repetition, retrieval-practice, memory, deliberate-practice, education
  version: 1.0.0
  author: enigmavibes
---

# Learning Faster

Help the user learn more in less time by replacing comfortable but weak habits (rereading, highlighting, passive video) with techniques that cognitive science consistently supports. Learning that feels hard while you do it ("desirable difficulty") usually sticks better. The assistant designs the plan, generates practice material, and quizzes the user when asked.

## When to use

- Preparing for exams, certifications or interviews.
- Learning a new field, programming language, instrument or professional skill.
- The user forgets what they read or watched, or "understands in class but blanks on the test".
- They ask how to study, take notes for learning, or build a self-study curriculum.

## When not to use

- Languages specifically → `language-learning` (it builds on this skill).
- Organizing a long-term knowledge base → `note-taking`.
- Solving maths problems step by step → `math-problem-solving`.
- Suspected learning disability (dyslexia, ADHD) → suggest an assessment alongside these techniques.

## Workflow

1. **Define the target performance.** What must the user be able to *do*, by when, and how will it be tested? ("Pass AWS SAA by March 15", "build a REST API in Go".)
2. **Map the territory.** Outline the topics, find a primary resource (one good book/course), and identify prerequisites. Skim everything once quickly to build a skeleton.
3. **Plan study sessions around retrieval.** Each session: brief input, then close the material and recall, solve, or explain.
4. **Schedule spacing.** Revisit each topic at growing intervals (e.g. day 1, 3, 7, 14, 30) or use an SRS app for facts.
5. **Interleave** related problem types once basics are in place.
6. **Use the Feynman check** on core concepts: explain simply, find gaps, go back to the source.
7. **Practise the real performance.** Past papers under time, real projects, mock interviews.
8. **Track errors.** Keep an error log; it becomes the most valuable revision material.
9. **Protect the basics:** sleep, short breaks, and sessions of 25–50 minutes.

## Best practices

### Retrieval practice

- **Test before you feel ready.** Closed-book recall, flashcards, practice questions, or writing everything you remember on a blank page ("brain dump"). Retrieval strengthens memory far more than rereading.
- **Turn headings into questions.** "Photosynthesis — light reactions" → "What are the inputs and outputs of the light reactions and where do they happen?"
- **Check answers immediately and correct.** Feedback matters; wrong answers that go uncorrected get reinforced.
- **Use pre-testing.** Attempting questions before studying a chapter improves later learning even when you fail.

### Spacing

- **Spread study over days rather than cramming.** The same total hours spaced out yields much better long-term retention.
- **Use SRS for discrete facts** (Anki, RemNote, Mochi). Keep cards atomic: one question, one answer. 15–30 minutes/day is sustainable; more invites burnout.
- **Space concepts too**, not only flashcards: reschedule problem sets and summaries.

### Interleaving and variation

- **Mix problem types** once each is understood (A B C B A C instead of AAA BBB CCC). It feels slower but trains the crucial skill of choosing the method.
- **Vary contexts and examples** so knowledge is not tied to one textbook framing.

### Understanding

- **Feynman technique:** explain the concept in plain language to an imagined 12-year-old; wherever you resort to jargon or hand-waving, that is a gap.
- **Elaborate:** ask "why does this work?" and "how does it connect to X?".
- **Dual coding:** combine words with diagrams, timelines, or sketches.
- **Concrete examples:** generate your own examples for each abstract principle.

### Skills and deliberate practice

- **Isolate the weakest sub-skill** and practise it at the edge of ability with fast feedback (a coach, tests, recordings, a linter).
- **Projects over tutorials.** After a minimal foundation, build something real slightly above current level; look things up just in time.
- **Record and review performance** (code reviews, video of a presentation, recordings of playing).

### Metacognition

- **Distrust fluency.** Feeling familiar with notes is not the same as being able to recall them.
- **Keep an error log:** problem, mistake, why, correct approach, card created.
- **Calibrate:** predict your score before each practice test; compare.

## Checklist

- [ ] Target performance and deadline defined.
- [ ] Topic map and primary resource chosen.
- [ ] Each session ends with active retrieval, not rereading.
- [ ] Spacing schedule or SRS deck set up.
- [ ] Interleaved practice planned after initial learning.
- [ ] Feynman explanations written for core concepts.
- [ ] Realistic practice tests or project milestones scheduled.
- [ ] Error log in use; sleep protected before exams.

## Examples

### Before

Student rereads lecture slides three times and highlights, watches recordings at 1.5×, crams the two nights before the exam. Feels confident; scores 58%.

### After — 4 weeks to a biology exam

- Week 1: skim all chapters, write 1 question per heading; first practice test (expect a low score).
- Daily: 45-minute block = 10 min reading, 25 min answering questions closed-book, 10 min checking + error log; 20 min Anki.
- Spacing: each chapter revisited on days 1, 3, 7, 14.
- Weeks 2–3: mixed question sets across chapters; Feynman explanations of the 8 core processes.
- Week 4: two timed past papers, review errors only; sleep 8 h the last three nights.

### Learning to code — project-based

Learn basics for 2 weeks (variables, control flow, functions) with exercises, then build a habit tracker CLI; each obstacle becomes a focused mini-lesson plus a flashcard for syntax you keep forgetting.

## Anti-patterns

- ❌ Rereading and highlighting as main strategy → ✅ closed-book recall and practice questions.
- ❌ Cramming the night before → ✅ spaced sessions over weeks; sleep before the exam.
- ❌ Blocked practice forever → ✅ interleaving once basics are understood.
- ❌ Tutorial hell → ✅ projects with just-in-time learning.
- ❌ Giant flashcards with paragraphs → ✅ atomic cards.
- ❌ Judging learning by how easy it feels → ✅ judging by test performance.

## Output format

Return a study plan: target and deadline, topic map, weekly schedule (table), session template, spacing scheme, practice-test milestones, and the first set of retrieval questions or flashcards ready to use. When quizzing, ask one question at a time, wait for the answer, then give feedback and the correct explanation.

## References

- Brown, Roediger and McDaniel, *Make It Stick*.
- Dunlosky et al. (2013), "Improving Students' Learning With Effective Learning Techniques".
- Anders Ericsson, *Peak* (deliberate practice).
- Barbara Oakley, *A Mind for Numbers* / "Learning How to Learn".

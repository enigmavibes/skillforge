---
name: clear-writing
description: Turn messy drafts and notes into clear, scannable prose that leads with the point, uses plain words and concrete verbs, and cuts everything the reader does not need. Use when writing or rewriting memos, docs, updates, announcements, reports or any text that must be understood quickly by busy readers.
license: MIT
metadata:
  title: Clear Writing
  topic: clarity
  tags: writing, clarity, plain-language, bluf, editing, structure, concision
  version: 1.0.0
  author: enigmavibes
---

# Clear Writing

Make the reader's job easy: they should know the point in the first two sentences, find any detail in seconds, and never reread a sentence to parse it. Clarity is a property of the reader's experience, not the writer's intent — judge every choice by how fast a busy, distracted reader gets the message and can act on it.

## When to use

- Drafting or rewriting a memo, status update, decision doc, announcement, report or internal wiki page.
- A draft is "fine" but long, vague, buried-lede or jargon-heavy.
- Turning bullet notes, a meeting transcript or a brain dump into something others can read.
- Writing for mixed audiences (executives, other teams, non-native speakers).

## When not to use

- Email-specific concerns (subject lines, the ask, follow-ups) → use `effective-emails`.
- Line-level proofreading of a nearly final text → use `editing-and-proofreading`.
- Fiction, narrative or persuasion through story → use `creative-writing` or `storytelling`.
- Research papers with discipline conventions → use `academic-writing`.

## Workflow

1. **Name the reader and the action.** Who reads this, what do they already know, and what should they do, decide or believe after reading? Write that as one sentence before anything else.
2. **Write the point in two sentences.** If you cannot, you are not ready to draft — think, don't type. This becomes the opening (BLUF: bottom line up front).
3. **Outline by the reader's questions.** List the 3–6 questions the reader will ask after the BLUF ("Why?", "What does it cost?", "What do you need from me?", "When?"). Each becomes a section or paragraph, ordered by importance to *them*.
4. **Draft fast, without polishing.** Get the whole structure down; perfection on paragraph one wastes time if paragraph four changes the conclusion.
5. **Cut pass.** Remove throat-clearing openings, repeated points, hedges, and anything the reader would not miss. Target 20–40% shorter than the first draft.
6. **Sentence pass.** Active voice, concrete subjects, strong verbs, one idea per sentence, average under ~20 words.
7. **Format for scanning.** Descriptive headings, bullets for parallel items, bold for the few things that must not be missed, tables for comparisons.
8. **Test.** Read only the first paragraph and the headings: does the reader get the message? Read aloud: where do you stumble?

## Best practices

### Structure

- **Lead with the conclusion (BLUF).** First sentence = decision, answer, or request. Background goes after, if at all. Readers who stop after one paragraph should still act correctly.
- **One paragraph, one job.** Open each paragraph with its topic sentence; a reader skimming first sentences should get the argument.
- **Order by reader priority, not chronology.** "What happened" in the order you experienced it is the most common structural failure.
- **Make headings informative.** "Costs rise 12% in Q3" beats "Costs". A heading should be a claim or a question, not a label, when the doc argues something.
- **Put numbers, dates and owners where action happens.** "Ship by 14 March (Lea)" not "soon, by the team".

### Words and sentences

- **Prefer the plain word.** use not utilize, help not facilitate, start not commence, about not approximately, because not due to the fact that.
- **Use concrete verbs, not nominalizations.** "We decided" not "a decision was made"; "analyze" not "perform an analysis of". Nominalizations hide who does what.
- **Active voice by default.** Passive is fine when the actor is unknown or irrelevant ("the server was restarted at 03:00") — not to dodge responsibility.
- **Keep subject and verb close.** Long interruptions between them force rereading.
- **One idea per sentence; vary length.** Mostly 10–20 words, occasionally a short punch. Sentences over 30 words almost always split cleanly.
- **Define or kill jargon and acronyms.** Spell out on first use; if the reader won't see it again, don't introduce it.
- **Be specific.** "Latency rose from 120 ms to 480 ms" not "performance degraded significantly". Vague words to hunt: significant, various, several, a number of, leverage, robust, impactful.

### Cutting

- **Delete throat-clearing.** "I wanted to reach out to give a quick update on…" → start with the update.
- **Delete hedges unless uncertainty is the point.** "I think it might perhaps be worth considering" → "Consider". When uncertainty matters, quantify it once ("~70% confident").
- **Delete intensifiers.** very, really, extremely, quite, actually, basically.
- **Cut redundant pairs.** "each and every", "first and foremost", "past history", "end result".

### Formatting for scanning

- **Bullets for 3+ parallel items**, prose for reasoning. Bullets that need "because" between them should be a paragraph.
- **Parallel grammar in lists.** Every bullet starts the same way (all verbs, or all nouns).
- **Bold sparingly.** At most one bolded phrase per section; bolding everything bolds nothing.
- **Tables for comparisons across 2+ attributes.** Options × criteria is a table, not four paragraphs.
- **White space.** Paragraphs of 1–4 sentences on screens; walls of text get skipped.

## Checklist

- [ ] The first two sentences state the point and any request.
- [ ] Reader and desired action are clear (to me, and visible in the text).
- [ ] Each paragraph opens with its topic sentence.
- [ ] Headings are informative, not just labels.
- [ ] No sentence over ~30 words without a reason.
- [ ] Active voice and concrete verbs; nominalizations removed.
- [ ] Jargon and acronyms defined or removed.
- [ ] Vague quantifiers replaced with numbers, dates and owners.
- [ ] At least 20% cut from the first draft.
- [ ] Lists are parallel; bold used for at most the critical few.

## Examples

### Before

> Following a number of discussions over the past several weeks with various stakeholders across the organization, it has been determined that there is a need to perform a review of our current onboarding process, as it has been observed that new hires are experiencing a significant amount of difficulty in becoming productive in a timely manner. We would therefore like to propose that a working group be established.

### After

> **Proposal: form a 4-person working group to fix onboarding by 30 June.** New engineers take 9 weeks on average to ship their first feature; the industry norm is 3–4. I need your approval and one volunteer from your team by Friday.
>
> **Why now:** we hire 14 engineers this half; at today's pace that's ~70 lost engineer-weeks.

What changed: BLUF with a decision and deadline; vague "significant difficulty" became a number; passive "it has been determined" became an owner; the ask is explicit and dated.

### Sentence-level

- "The implementation of the caching layer resulted in a reduction of costs." → "The caching layer cut costs by 18%."
- "It is recommended that users ensure that their passwords are updated." → "Update your password."

## Anti-patterns

- ❌ Chronological story ending with the conclusion → ✅ conclusion first, story only if it earns its place.
- ❌ "Update" as a title → ✅ a title that carries the message ("Launch slips one week; no customer impact").
- ❌ Hedging every claim → ✅ state claims plainly and flag the one real uncertainty with a number.
- ❌ Bullets that are fragments of a single argument → ✅ a paragraph with logical connectors.
- ❌ Synonyms for variety in technical text ("user", "customer", "client" for one thing) → ✅ one term, used consistently.
- ❌ Writing to sound smart → ✅ writing to be understood on first read by the least-expert intended reader.

## Output format

When rewriting: give the full revised text first, then 3–6 bullets naming the main changes (structure, cuts, specificity) and any question you need answered (missing numbers, owners, deadlines — mark them `[TODO: …]` in the text rather than inventing them). When reviewing: list issues by impact (structure → clarity → concision → style), quoting each offending passage with a concrete rewrite.

## References

- "Plain Language Guidelines" (US federal plainlanguage.gov)
- "On Writing Well" — William Zinsser
- "Style: Lessons in Clarity and Grace" — Joseph M. Williams
- "The Minto Pyramid Principle" — Barbara Minto

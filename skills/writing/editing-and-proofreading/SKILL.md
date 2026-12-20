---
name: editing-and-proofreading
description: Edit and proofread text in disciplined passes — structure, then paragraphs, then sentences, then words and mechanics — catching common errors and enforcing a consistent style while preserving the author's voice. Use when revising a draft, proofreading before publishing, applying a style guide, or giving tracked-change style feedback.
license: MIT
metadata:
  title: Editing and Proofreading
  topic: editing
  tags: editing, proofreading, grammar, style-guide, revision, copyediting, consistency
  version: 1.0.0
  author: enigmavibes
---

# Editing and Proofreading

Editing makes a text do its job better; proofreading makes sure nothing is wrong on the surface. Work from big to small: fixing commas in a paragraph you'll delete is waste. Change what improves the reader's experience, explain non-obvious changes, and keep the author's voice — an edit that makes text "sound like the editor" is a failed edit.

## When to use

- A draft is complete and needs revision before it goes out.
- Final proofread of a document, article, website copy, résumé, slide deck or book chapter.
- Applying or creating a house style guide; harmonizing a multi-author document.
- Giving editorial feedback to another writer.
- Checking text written by a non-native speaker or translated text.

## When not to use

- The draft doesn't exist yet or the core message is unclear → use `clear-writing` first.
- Fiction-specific developmental critique → use `creative-writing`.
- Academic argument and citations → use `academic-writing`, then come back for the proofread.

## Workflow

1. **Establish the brief.** Audience, purpose, level of edit requested (developmental, line, copyedit, proofread), style guide (AP, Chicago, house style), variant (US/UK English), hard constraints (length, legal wording, quotes that must stay verbatim).
2. **Read once without editing.** Note the main point, the intended reader, and where you got lost or bored.
3. **Pass 1 — Structure.** Is the main point up front? Is the order logical? Missing or redundant sections? Move, cut, merge.
4. **Pass 2 — Paragraphs.** One idea per paragraph, topic sentences, transitions, lengths.
5. **Pass 3 — Sentences.** Clarity, length, voice, parallelism, ambiguity, rhythm.
6. **Pass 4 — Words.** Precision, jargon, repetition, tone, inclusive language, wordiness.
7. **Pass 5 — Mechanics (proofread).** Spelling, grammar, punctuation, numbers, capitalization, names, links, formatting, consistency.
8. **Final read in a different format** (aloud, printed, different font, or reversed paragraph order for typos). Fresh eyes catch what familiarity hides.
9. **Report** changes with rationale for anything substantive.

## Best practices

### Level of edit

- **Match the edit to the request.** A "quick proofread" doesn't license restructuring; if structural problems are severe, flag them separately instead of silently rewriting.
- **Separate must-fix from suggestions.** Errors (wrong facts, grammar, broken links) vs preferences (word choice, rhythm). Label them.
- **Query, don't guess.** If a fact, name, number or meaning is unclear, ask (`[Query: is this €4.2M or $4.2M?]`) rather than "fixing" it into a new error.

### Common errors to hunt

- **Confusables:** its/it's, their/there/they're, affect/effect, complement/compliment, ensure/insure, principal/principle, lose/loose, fewer/less, i.e./e.g.
- **Agreement:** subject–verb across long interruptions ("The list of items *are*" → *is*); pronoun–antecedent.
- **Dangling and misplaced modifiers:** "After reviewing the code, the bug was obvious" (who reviewed?).
- **Faulty parallelism** in lists and comparisons.
- **Comma splices and run-ons;** missing comma after long introductory clauses; serial comma consistency.
- **Doubled words** ("the the") and missing small words — invisible to the author's brain.
- **Numbers that don't add up:** percentages summing to 100, totals, dates and weekdays matching (verify "Tuesday 14 March" is actually a Tuesday).
- **Names and titles:** spelling of people, companies, product names (iPhone, GitHub, PostgreSQL).

### Consistency (style sheet)

- **Keep a running style sheet** while editing: spelling variant, serial comma, capitalization of headings (sentence vs title case), number style (numerals from 10 or all numerals), date and time format, hyphenation choices (email/e-mail, onboarding/on-boarding), terms and their exact spelling.
- **One term per concept.** Flag drift (customer/client/user).
- **Consistent formatting:** list punctuation, heading levels, bold/italic usage, quote marks (straight vs curly), dashes (em dash vs spaced en dash).

### Preserving voice

- **Change the minimum needed.** If a sentence is clear and correct, leave it even if you'd write it differently.
- **Keep the author's register and signature phrases** unless they cause confusion.
- **Explain big changes in one line** so the author learns and can push back.

### Tools

- **Use spellcheck and grammar tools as a first sweep, never a final authority** — they miss context errors and suggest wrong "fixes".
- **Search for your known weaknesses** (e.g. find all "very", double spaces, "  ", straight quotes).
- **Check links and cross-references** by actually opening them.

## Checklist

- [ ] Brief known: audience, edit level, style guide, language variant.
- [ ] Structure pass done before line edits.
- [ ] Main point is early and clear.
- [ ] Sentences unambiguous; modifiers attached correctly; lists parallel.
- [ ] Confusables, agreement and punctuation checked.
- [ ] Numbers, dates, totals and names verified.
- [ ] Style sheet applied consistently (spelling, caps, numbers, dates, terms).
- [ ] Links and cross-references work.
- [ ] Final read in a different medium or aloud.
- [ ] Substantive changes explained; queries listed for the author.

## Examples

### Before

> Our new feature, which we have been working on for a long time and which many of our users have requested, are now available for all customers, it allows you to export reports to excel, pdf and also to CSV. After clicking the export button, the file is downloaded automatically.

### After

> Our most-requested feature is now available to all customers: you can export reports to Excel, PDF and CSV. Click **Export** and the file downloads automatically.

Changes:
- Subject–verb agreement ("feature… are" → "is") and comma splice fixed.
- Dangling modifier ("After clicking…, the file") rewritten.
- Parallel list; product names capitalized (Excel, PDF).
- Cut "which we have been working on for a long time" — not reader-relevant (author may restore).

### Style sheet excerpt

| Item | Decision |
|---|---|
| Variant | US English |
| Serial comma | Yes |
| Headings | Sentence case |
| Numbers | Words for one–nine, numerals from 10; always numerals for units (5 GB) |
| Dates | 14 March 2026 |
| Terms | "sign in" (verb), "sign-in" (noun); "email" no hyphen |

## Anti-patterns

- ❌ Proofreading first, then restructuring → ✅ big-to-small passes.
- ❌ Rewriting everything in the editor's voice → ✅ minimal effective changes.
- ❌ Silently changing facts or meaning → ✅ query the author.
- ❌ Trusting a grammar checker's every suggestion → ✅ judge in context.
- ❌ Unexplained wholesale rewrites → ✅ tracked changes with brief rationale.
- ❌ Imposing a personal style rule as "correct" (e.g. never split infinitives) → ✅ follow the chosen style guide; distinguish rules from preferences.

## Output format

Default: the corrected text, followed by a change log grouped by type (Structure · Clarity · Grammar/Mechanics · Consistency) and a list of `[Query]` items for the author. If the user wants tracked changes, show `~~deleted~~` and **inserted** inline or a Before → After table for each change. For long texts, summarize recurring issues once instead of listing every instance. Include the style sheet when you made consistency decisions.

## References

- The Chicago Manual of Style (17th/18th ed.)
- AP Stylebook
- "The Copyeditor's Handbook" — Amy Einsohn & Marilyn Schwartz
- Merriam-Webster's / Oxford dictionaries for spelling authority

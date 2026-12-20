---
name: academic-writing
description: Write and revise academic papers, theses and essays with a clear contribution, IMRaD or argument structure, evidence-backed claims, correct citations and calibrated hedging. Use when drafting or reviewing a research paper, thesis chapter, literature review, abstract, essay, grant section or response to reviewers.
license: MIT
metadata:
  title: Academic Writing
  topic: academic
  tags: academic-writing, research, thesis, citations, imrad, abstract, literature-review
  version: 1.0.0
  author: enigmavibes
---

# Academic Writing

Academic prose exists to make a precise, defensible claim and show the evidence for it so that experts can check, build on, or refute it. Be clear about what is new, support every claim with data or a citation, hedge in proportion to evidence, and follow the conventions of the target discipline and venue. Never fabricate sources, data or quotations.

## When to use

- Drafting or restructuring a paper, thesis chapter, dissertation, or term essay.
- Writing an abstract, introduction, literature review, discussion or conclusion.
- Tightening argumentation and the flow from claim to evidence.
- Fixing citation style, hedging, or academic register.
- Writing a response-to-reviewers letter or a grant/proposal section.

## When not to use

- Blog-style explanations for practitioners → use `technical-blog-post`.
- General workplace documents → use `clear-writing`.
- Final proofreading of finished text → use `editing-and-proofreading` (after this skill).

## Workflow

1. **Pin the contribution.** Write one sentence: "We show/argue that X, which matters because Y, using Z." Everything else is in service of this sentence.
2. **Identify venue and conventions.** Discipline (STEM, social science, humanities), journal/conference author guidelines, word limits, citation style (APA 7, Chicago, MLA, IEEE, Vancouver, Harvard), required sections.
3. **Outline by section and by claim.** For each section, list its claims and the evidence or citation for each.
4. **Draft the figures/tables and results first** (empirical work), then methods, then discussion, then introduction, then abstract and title last.
5. **Check the argument chain.** Each paragraph: claim → evidence → interpretation → link to the next.
6. **Calibrate hedging and claims** against what the evidence supports.
7. **Verify every citation** against the source — existence, correct attribution, page numbers for quotes.
8. **Revise for clarity** (see `clear-writing` principles), then format to the venue's style.

## Best practices

### Contribution and framing

- **State the gap and the contribution explicitly in the introduction**, typically by paragraph 3: "However, no study has… Here we…". Reviewers look for it.
- **Use the CARS move structure for introductions:** establish the territory → identify the niche (gap) → occupy the niche (your aims, contribution, roadmap).
- **Make the title informative.** State the finding or the question with key terms: "Sleep restriction impairs working memory in adolescents: a randomized trial" beats "A study of sleep".

### Structure

- **IMRaD for empirical work:** Introduction (why and what), Methods (how, reproducibly), Results (what was found, without interpretation), Discussion (what it means, limitations, implications).
- **Argument structure for humanities/theory:** thesis → roadmap → sections each advancing a sub-claim → counterarguments addressed → conclusion that extends, not repeats.
- **Abstract = mini-paper** (150–300 words): context (1 sentence), gap, aim, method, key results with numbers, conclusion/implication. No citations, no undefined acronyms.
- **Literature review synthesizes, not summarizes.** Organize by theme, debate or method, not author-by-author. Each paragraph should make a claim about the field.
- **Discussion order:** main finding restated → relation to prior work → mechanisms/interpretation → limitations → implications and future work.

### Evidence and claims

- **Every non-obvious claim needs evidence or a citation.** Statistics: report effect sizes and confidence intervals, not only p-values.
- **Separate results from interpretation.** "Group A scored 12% higher (95% CI 7–17)" in Results; "this suggests…" in Discussion.
- **Address alternative explanations and counterevidence** — reviewers will.
- **Report limitations honestly and specifically** (sample, design, generalizability), with their likely direction of bias.

### Hedging

- **Match verb strength to evidence.** demonstrates/shows (strong, replicated) > indicates/suggests (moderate) > may/might/could (speculative).
- **Don't over-hedge.** "It might possibly be suggested that…" undermines solid findings; one hedge per claim is enough.
- **Never claim causation from correlational data** ("associated with", not "causes").

### Citations and integrity

- **Cite primary sources** where possible; cite reviews for broad background.
- **Never invent references.** When unsure a source exists or says what's claimed, flag it `[VERIFY]` and tell the user to check it. AI-generated citations are a known failure mode.
- **Paraphrase genuinely and still cite;** quote sparingly with page numbers.
- **Use a reference manager** (Zotero, BibTeX/BibLaTeX, Mendeley) and a consistent style.
- **Disclose AI assistance** according to the venue's and institution's policy.

### Register

- **Precise, not pompous.** "use" not "utilize"; define terms once and use them consistently.
- **First person is acceptable in most fields today** ("We measured…"); check the venue.
- **Prefer active voice for clarity**; passive is acceptable in Methods where the actor is obvious.

## Checklist

- [ ] One-sentence contribution written and visible in abstract and introduction.
- [ ] Gap explicitly stated; contribution distinguished from prior work.
- [ ] Structure matches discipline (IMRaD or argument) and venue guidelines.
- [ ] Results separated from interpretation.
- [ ] Every claim supported by data or a verified citation.
- [ ] Effect sizes/uncertainty reported; no causal language for correlational data.
- [ ] Hedging calibrated; limitations specific.
- [ ] Citation style consistent; all references verified to exist and match.
- [ ] Abstract within word limit, standalone, contains key numbers.
- [ ] Word count, formatting and figure requirements of the venue met.

## Examples

### Before (vague intro paragraph)

> Social media is very important nowadays and many researchers have studied it. In this paper we look at social media and its effects on students, which is an interesting topic.

### After (CARS moves)

> Adolescents spend a median of 4.8 hours per day on social platforms [citation], and heavy use has been associated with poorer sleep [citations]. However, existing studies rely on self-reported screen time, which correlates only weakly with logged use [citation]. Here we combine device-logged usage with actigraphy in 412 students to test whether late-evening use, rather than total use, predicts sleep onset delay.

### Hedging calibration

- Over-claimed: "This proves that remote work increases productivity."
- Calibrated: "In our sample, remote workers completed 9% more tickets (95% CI 3–15%), suggesting a productivity gain in this setting; self-selection into remote roles may partly explain the effect."

## Anti-patterns

- ❌ Contribution only revealed in the conclusion → ✅ stated in abstract and introduction.
- ❌ Literature review as a list of summaries → ✅ thematic synthesis leading to the gap.
- ❌ Fabricated or unverified references → ✅ only cite what you've verified; flag uncertain ones.
- ❌ Interpretation mixed into Results → ✅ Results report, Discussion interprets.
- ❌ "Significant" meaning "large" → ✅ reserve for statistical significance; report effect size.
- ❌ Conclusion that repeats the abstract → ✅ implications, limits, next questions.

## Output format

When drafting: deliver the section text in the venue's conventions, with `[CITATION NEEDED: claim]` or `[VERIFY: source]` placeholders instead of invented references, followed by notes on assumptions. When reviewing: a reviewer-style report — summary of contribution, major issues (argument, evidence, structure), minor issues (style, citations), each with a concrete suggested revision.

## References

- APA Publication Manual, 7th edition
- The Chicago Manual of Style
- "Writing Science" — Joshua Schimel
- "They Say / I Say" — Gerald Graff & Cathy Birkenstein
- John Swales' CARS model (Create a Research Space)

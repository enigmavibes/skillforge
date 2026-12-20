---
name: technical-blog-post
description: Plan, write and ship technical blog posts developers actually read and share — a sharp angle, a reader-first outline, runnable code samples, useful diagrams, an honest title and hook, and a distribution plan. Use when writing a dev blog post, tutorial, engineering-blog article, postmortem write-up, launch post or conference-talk companion.
license: MIT
metadata:
  title: Technical Blog Post
  topic: tech-blogging
  tags: blogging, technical-writing, tutorials, developer-content, code-samples, devrel, content
  version: 1.0.0
  author: enigmavibes
---

# Technical Blog Post

A good technical post gives a specific reader a specific capability or insight they couldn't easily get elsewhere, proves it with working code or real data, and respects their time. Choose a narrow angle, write for one reader, make every code sample runnable, and treat distribution as part of the work, not an afterthought.

## When to use

- Writing a tutorial, how-to, deep dive, "how we built X", benchmark, or lessons-learned post.
- Turning an internal doc, incident, talk or PR into a public engineering-blog article.
- Writing a product/feature launch post for developers.
- Reviewing a draft post for technical accuracy, structure and engagement.

## When not to use

- Reference documentation or READMEs → use project documentation conventions (and `clear-writing`).
- Peer-reviewed research → use `academic-writing`.
- Marketing copy without technical substance → marketing skills.

## Workflow

1. **Pick the post type and angle.** Types: tutorial (do X step by step), explainer (how X works), war story (what broke and how we fixed it), opinion/comparison (X vs Y for Z), benchmark, launch. The angle is the specific claim: not "Intro to Postgres indexes" but "Why your Postgres index isn't used: 5 planner gotchas".
2. **Define the reader and prerequisites.** "Backend dev who knows SQL, hasn't read EXPLAIN plans." State prerequisites in the post.
3. **Write the promise.** One sentence: "By the end, you'll be able to ___." If it's vague, the angle is too broad.
4. **Outline with headings as steps or claims.** 4–8 sections. Each heading is scannable and meaningful on its own.
5. **Build the code first.** Create a working repo/gist; run every sample; pin versions; capture real output.
6. **Draft fast**, then add diagrams where text strains (architecture, flows, before/after).
7. **Write the title and intro last** — once you know what the post actually delivers.
8. **Technical review** by someone in the target audience; follow your own tutorial from a clean environment.
9. **Publish and distribute** (see below); respond to comments; update when versions change.

## Best practices

### Angle and title

- **Narrow beats broad.** A post that fully solves one problem outperforms a shallow survey.
- **Lead with a real problem or a surprising result.** "We cut cold starts from 9 s to 400 ms" earns a click honestly.
- **Write honest, specific titles.** Include the technology and the outcome: "Zero-downtime Postgres migrations with pg_repack". Avoid clickbait the post doesn't pay off.
- **Aim for 50–70 characters** so titles don't truncate in search results and feeds.

### Intro (first ~100 words)

- **State the problem, who has it, and what the reader will get.** No history of computing, no "In today's fast-paced world".
- **Show the payoff early** — the final code, the graph, or the number — then explain how to get there.
- **List prerequisites and versions** (e.g. "Node 22, PostgreSQL 17").

### Code samples

- **Every snippet must run** as shown or be clearly marked as an excerpt (`// ...`). Test them; broken code destroys trust.
- **Keep snippets short (≤25 lines)** and focused; link the full repo for the rest.
- **Show the output** after commands, including realistic errors where useful.
- **Annotate the why, not the what** — comments on non-obvious lines only.
- **Use syntax highlighting with language tags** and copy-friendly blocks (no `$` prompts inside copyable commands, or be consistent).
- **Pin versions and dates.** Tech rots; "Updated: March 2026, tested with React 19" earns trust.
- **Never include real secrets, internal hostnames or customer data.** Use placeholders like `YOUR_API_KEY`.

### Diagrams and visuals

- **Use a diagram when you'd otherwise write "as shown below, A calls B which then…"**: architecture, sequences, state machines, before/after.
- **Prefer diagrams-as-code** (Mermaid, D2, Excalidraw source) so they're editable and diffable.
- **Label everything and keep ≤7 boxes per diagram.** Add alt text for accessibility.
- **Charts for performance claims:** show methodology (hardware, dataset, runs, variance).

### Structure and style

- **Scannable headings, short paragraphs, bold key takeaways.** Many readers skim first, then decide to read.
- **Explain trade-offs and when NOT to use the technique.** It separates expert posts from hype.
- **Length follows content:** tutorials 1,500–3,000 words are common; don't pad to hit a number.
- **End with a summary, next steps and links** (repo, docs, related posts).

### Distribution

- **Plan channels before publishing:** company/personal blog (canonical), dev.to/Hashnode/Medium cross-post with canonical URL, Hacker News, relevant subreddits, Lobsters, newsletters, LinkedIn, Mastodon/Bluesky/X, community Discords/Slacks.
- **Write a channel-native post**, not just a link: the key insight in 2–3 lines plus the link.
- **Follow community rules** (no vote rings, disclose affiliation).
- **Repurpose:** thread, talk, short video, docs page.
- **Measure** read time and scroll depth, not just pageviews; update top posts annually.

## Checklist

- [ ] One-sentence angle and promise; reader and prerequisites stated.
- [ ] Title specific, honest, 50–70 chars.
- [ ] Intro shows problem and payoff within ~100 words.
- [ ] All code tested from a clean environment; versions pinned; repo linked.
- [ ] No secrets, internal names or customer data in code or screenshots.
- [ ] Diagrams where flows/architecture are described; alt text present.
- [ ] Trade-offs and limitations discussed.
- [ ] Reviewed by a target reader; tutorial followed end to end.
- [ ] Meta description, canonical URL, social image set.
- [ ] Distribution plan with channel-specific blurbs.

## Examples

### Weak vs strong angle

- ❌ "An Introduction to Caching" → ✅ "Caching Stripe API responses in Redis without serving stale prices".
- ❌ "Our Journey with Kubernetes" → ✅ "We moved 40 services off Kubernetes to ECS: costs, wins, regrets".

### Intro (after)

> Our CI took 23 minutes per PR, and developers had started batching changes to avoid it. In two weeks we got it to 6 minutes without new hardware. This post walks through the four changes that mattered — test sharding, a remote build cache, Docker layer ordering and killing one slow integration suite — with the GitHub Actions config for each. You'll need basic GitHub Actions knowledge; everything was tested in March 2026.

### Outline (tutorial)

1. The problem and the end result (screenshot + timing graph)
2. Measure first: finding where the 23 minutes go
3. Change 1: shard tests across 4 runners (config + numbers)
4. Change 2: remote build cache
5. Change 3: Docker layer ordering
6. Change 4: the suite we deleted, and why that was safe
7. What didn't work
8. Summary, repo link, next steps

## Anti-patterns

- ❌ "Ultimate guide to everything" scope → ✅ one problem solved completely.
- ❌ Untested or screenshot-only code → ✅ runnable, copyable, tested snippets.
- ❌ Burying the result at the end → ✅ show payoff up front.
- ❌ Only the happy path → ✅ include gotchas, errors and what didn't work.
- ❌ Publishing and walking away → ✅ distribution plan and comment engagement.
- ❌ Undated tutorials → ✅ tested-on date and versions, updated or marked when outdated.

## Output format

Deliver in order: (1) angle, target reader and promise; (2) 3 title options; (3) outline; (4) full draft in Markdown with fenced, language-tagged code and Mermaid diagrams where useful; (5) a meta description (≤155 chars); (6) 2–3 channel-specific distribution blurbs. Mark anything you couldn't verify (versions, benchmarks) with `[VERIFY]`.

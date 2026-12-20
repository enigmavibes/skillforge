---
name: note-taking
description: Design a note-taking system that captures quickly, processes regularly, links ideas and makes notes easy to find and reuse — atomic notes, PARA organization, Zettelkasten-style linking and progressive summarization. Use when someone sets up Obsidian, Notion or paper notes, has messy unusable notes, or wants a second brain.
license: MIT
metadata:
  title: Note-Taking
  topic: notes
  tags: note-taking, zettelkasten, para, obsidian, knowledge-management, second-brain, productivity
  version: 1.0.0
  author: enigmavibes
---

# Note-Taking

Help the user build a note system whose value is measured by what comes *out* of it — essays, decisions, projects, exam answers — not by how much goes in. The pipeline is capture → process → connect → retrieve → create. Keep the structure minimal and let it grow from use.

## When to use

- Setting up a note app (Obsidian, Logseq, Notion, Apple Notes, OneNote) or a paper system.
- Notes are scattered, duplicated, or never reread.
- Taking notes from books, lectures, meetings, or research.
- Building a "second brain", Zettelkasten or knowledge base for writing or research.

## When not to use

- Memorizing for an exam → `learning-faster` (notes help, but retrieval practice matters more).
- Task and calendar management → `time-management`.
- Team documentation or wikis → a technical documentation skill.

## Workflow

1. **Clarify the purpose.** What will notes be used for: studying, writing, research, projects, work meetings? Purpose decides structure.
2. **Pick one inbox per context.** A quick-capture place on phone and desktop (daily note, inbox folder, notebook page). Speed beats structure at capture time.
3. **Set a processing rhythm.** Daily or every 2–3 days: empty the inbox — delete, file, turn into a task, or rewrite as a permanent note.
4. **Choose a light organization.** PARA folders (Projects, Areas, Resources, Archive) for actionability, plus links/tags for ideas.
5. **Write permanent notes** in your own words: one idea per note, a descriptive title, links to related notes, source reference.
6. **Connect.** For each new note, add 1–3 links to existing notes and explain *why* they relate.
7. **Create maps of content (MOCs)** once a topic has ~10+ notes: an index note that orders and comments the links.
8. **Retrieve and reuse.** Before starting any output, search and pull related notes; review MOCs periodically.

## Best practices

### Capture

- **Capture fast, process later.** One tap or keyboard shortcut to an inbox. Do not choose folders or tags while capturing.
- **Capture your reaction, not just the quote.** "Why did this strike me?" in one line saves hours later.
- **Always store the source** (author, title, page/timestamp, URL) — retrieval and citation depend on it.

### Processing

- **Rewrite in your own words.** Copy-paste is collecting, not learning. Paraphrasing forces understanding and reveals gaps.
- **Apply progressive summarization for long sources:** layer 1 = captured passages, layer 2 = bold the key parts, layer 3 = highlight the best of the bold, layer 4 = a short summary at the top. Do each layer only when you revisit the note.
- **Lecture/meeting notes:** Cornell layout works — notes on the right, cue questions on the left, summary at the bottom. For meetings, record decisions, owners and dates separately from discussion.

### Atomic notes

- **One idea per note, titled as a claim.** "Spacing beats massed practice for long-term retention" is reusable; "Learning notes 3" is not.
- **Keep notes small (≈100–400 words)** so they can be combined into many outputs.
- **Make each note self-contained** — understandable without opening the source.

### Organization

- **PARA by actionability:** Projects (short-term, with a deadline), Areas (ongoing responsibilities), Resources (topics of interest), Archive (inactive). Move, don't duplicate.
- **Links over deep folders.** Two levels of folders max; relationships live in links and MOCs.
- **Few, consistent tags.** Use tags for status or type (#idea, #todo, #source), not for every topic; an unused tag taxonomy is a sign of over-engineering.
- **Use plain-text formats when longevity matters** (Markdown files survive app changes).

### Retrieval

- **Review regularly.** Weekly: process inbox, revisit one MOC. Random note review (plugins or a "resurface" habit) sparks new connections.
- **Search-friendly titles and aliases.** Include synonyms people would search for.
- **Output is the test.** If notes never feed an essay, decision, or answer, simplify the system.

## Checklist

- [ ] Purpose of the notes written down.
- [ ] Single capture inbox on every device.
- [ ] Processing cadence set (daily/2–3 days).
- [ ] PARA (or similarly simple) top-level structure created.
- [ ] Permanent-note template: claim title, body in own words, links, source.
- [ ] Linking rule: 1–3 meaningful links per new note.
- [ ] MOCs for topics with 10+ notes.
- [ ] Weekly review in the calendar.

## Examples

### Before

A Notion workspace with 40 nested pages, 300 web clips never reread, tags like #interesting and #todo-maybe, meeting notes spread across three apps.

### After — permanent note (Markdown)

```markdown
# Interleaving improves the ability to choose the right method

Mixing problem types during practice forces you to identify *which*
strategy applies, which blocked practice skips. It feels harder and
slower but transfers better to exams, where problems arrive mixed.

Related:
- [[Desirable difficulties make learning stick]] — interleaving is one of them
- [[Blocked practice is still useful for first exposure]] — the counterpoint

Source: Brown, Roediger, McDaniel — Make It Stick, ch. 3
```

### Meeting note template

```markdown
# 2026-12-14 Pricing sync
Attendees: …
## Decisions
- Annual plan discount set at 15% (owner: Lea)
## Actions
- [ ] Update pricing page — Tom — Dec 18
## Notes
…
```

## Anti-patterns

- ❌ Collecting hundreds of clips "for later" → ✅ processing into a few notes in your own words.
- ❌ Designing the perfect taxonomy before writing any notes → ✅ start minimal, add structure when friction appears.
- ❌ Giant notes covering a whole book → ✅ atomic notes plus a short source note linking them.
- ❌ Links without context → ✅ one phrase explaining why the notes relate.
- ❌ Switching apps every few months → ✅ plain text and a stable workflow.
- ❌ Highlighting everything → ✅ layered summarization only on revisit.

## Output format

Propose the system as: purpose, tool recommendation (with rationale), folder structure, templates (code blocks), processing and review routine, and a 7-day start plan. When converting the user's raw notes, return rewritten atomic notes with suggested titles and links.

## References

- Sönke Ahrens, *How to Take Smart Notes* (Zettelkasten).
- Tiago Forte, *Building a Second Brain* (PARA, progressive summarization).
- Walter Pauk, *How to Study in College* (Cornell notes).

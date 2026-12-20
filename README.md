<div align="center">

<img src="assets/logo.svg" width="128" alt="skillforge logo" />

# skillforge

**A fast, model-agnostic library of AI skills.**
Search, compose and load portable expert skills into **any** LLM — Claude, GPT, Gemini or local.

[![npm](https://img.shields.io/npm/v/@enigmavibes/skillforge?color=8b5cf6&label=npm)](https://www.npmjs.com/package/@enigmavibes/skillforge)
[![CI](https://github.com/enigmavibes/skillforge/actions/workflows/ci.yml/badge.svg)](https://github.com/enigmavibes/skillforge/actions/workflows/ci.yml)
![node](https://img.shields.io/badge/node-%3E%3D18-8b5cf6)
![dependencies](https://img.shields.io/badge/dependencies-0-67e8f9)
[![license](https://img.shields.io/badge/license-MIT-a78bfa)](LICENSE)

[**Browse the catalog →**](https://enigmavibes.github.io/skillforge/)

</div>

---

A **skill** is a small, portable Markdown file of expert best-practices for one task — "optimize a Dockerfile", "write a cold email", "avoid overfitting". `skillforge` gives you **105+ skills across 100+ domains**, a blazing-fast local search, and a one-call API that renders the right skills into the exact format your model wants. Zero dependencies, pure Node.

## Why

- ⚡ **Instant & local** — a prebuilt index and ranked search. No network, no API key, no setup.
- 🧩 **Model-agnostic** — render any skill to **Claude**, **OpenAI**, **Markdown** or **JSON**. One library, every model.
- 📚 **100+ domains** — software, security, data, design, writing, business, career, life.
- 🪶 **Zero dependencies** — Node core only. Tiny, auditable, fast.
- ✍️ **Portable & extensible** — skills are just Markdown with frontmatter. Add your own in seconds.

## Install

```bash
npm install -g @enigmavibes/skillforge   # CLI everywhere
# or run without installing:
npx @enigmavibes/skillforge search "optimize dockerfile"
# or as a library:
npm install @enigmavibes/skillforge
```

## CLI

```bash
skillforge search "write a cold email"      # ranked results
skillforge show writing-effective-emails    # print a skill
skillforge use "optimize dockerfile" -f claude -n 2   # render for a model
skillforge list -d devops                   # browse a domain
skillforge domains                          # all domains + counts
skillforge new devops "Helm Charts"         # scaffold a new skill
skillforge validate                         # check every skill file
skillforge build                            # rebuild the index
```

`use` outputs context ready to paste or pipe into any model:

```bash
# feed the best skill straight into a prompt
skillforge use "fix an N+1 query" -f markdown
```

## Library

```js
import { skillsFor, search, getSkill, render } from '@enigmavibes/skillforge';

// one call: pick the best skills and format them for your model
const system = skillsFor('optimize my dockerfile', { format: 'claude', limit: 3 });
// → { system: "You have been given the following expert skills..." }

const messages = skillsFor('write a cold email', { format: 'openai' });
// → [{ role: 'system', content: '...' }]

// or search + render yourself
const hits = search('overfitting', { domain: 'machine-learning', limit: 5 });
const text = render(hits, { format: 'markdown' });
```

### Use it with the Claude API

```js
import Anthropic from '@anthropic-ai/sdk';
import { skillsFor } from '@enigmavibes/skillforge';

const anthropic = new Anthropic();
const task = 'Review this Dockerfile for size and security.';

const { system } = skillsFor(task, { format: 'claude', limit: 3 });
const res = await anthropic.messages.create({
  model: 'claude-opus-4-8',
  max_tokens: 1024,
  system,                                   // ← the matched skills
  messages: [{ role: 'user', content: task }],
});
```

### API

| Function | Returns |
| --- | --- |
| `search(query, {domain?, model?, limit?})` | Ranked skill records |
| `skillsFor(query, {format?, limit?, domain?, model?})` | Rendered payload for a model |
| `render(skills, {format})` | `markdown` → string · `claude` → `{system}` · `openai` → `[{role,content}]` · `json` → records |
| `getSkill(slug)` | One skill with its body |
| `loadSkills()` | Every skill |
| `domains()` | `{ domain: count }` |

## The skill format

Every skill is a Markdown file with frontmatter under `skills/<domain>/<slug>.md`:

```markdown
---
name: Dockerfile Best Practices
slug: dockerfile-best-practices
domain: devops
description: Build small, fast, secure container images.
keywords: docker, dockerfile, container, image
models: all
version: 1.0.0
---

## When to use
Containerizing an application.

## Practices
- Use multi-stage builds; ship only the runtime artifact.
- ...
```

Human-readable, diff-friendly, portable. `models` can be `all` or a comma list (`claude, openai`) to scope a skill.

## Add a skill

```bash
skillforge new <domain> "Your Skill Name"   # scaffold the file
# edit skills/<domain>/<slug>.md
skillforge validate && skillforge build      # check + reindex
```

PRs welcome — see [CONTRIBUTING](CONTRIBUTING.md). The goal is deep, high-quality coverage across every domain.

## Contributing & roadmap

- [ ] Grow to 250+ skills with multiple skills per domain
- [ ] Skill packs / collections
- [ ] Embeddings-based semantic search (optional)
- [ ] Python port of the loader

## License

MIT © [enigmavibes](https://github.com/enigmavibes)

# Contributing to skillforge

Thanks for making everyone's AI better! The most valuable contributions are **new skills** and **improvements to existing ones**. You don't need to know the codebase: a skill is one Markdown file.

## Where things live

```text
skills/
  <domain>/
    domain.json              ← domain title, icon, description
    <skill-name>/
      SKILL.md               ← the skill (required)
      references/…           ← optional extra docs the skill links to
      scripts/…              ← optional helper scripts
packs/<pack>.json            ← curated packs: { title, icon, description, skills: [...] }
community/skills.json        ← featured skills from other repos (installed from their source)
templates/SKILL.md           ← the template for new skills
src/ bin/ site/ scripts/     ← CLI, library and website (you rarely need these)
```

Nothing is generated in the repo: the index and the website are built automatically by CI.

## Add a skill in 3 steps

**1. Scaffold it**

```bash
git clone https://github.com/enigmavibes/skillforge && cd skillforge
npm run new -- <domain> <skill-name>        # e.g. npm run new -- devops-cloud helm-charts
```

Domains: `engineering`, `languages`, `web-mobile`, `devops-cloud`, `data-ai`, `security`, `design`, `product`, `marketing`, `writing`, `business`, `money`, `career`, `productivity`, `life`. Need a new one? Add `skills/<new-domain>/domain.json` in the same PR.

**2. Write it** — open `skills/<domain>/<skill-name>/SKILL.md` and fill in the template:

```markdown
---
name: helm-charts                      # = folder name, lowercase-with-hyphens
description: What it makes the AI do well. Use when <concrete triggers>.
license: MIT
metadata:
  title: Helm Charts
  topic: helm
  tags: helm, kubernetes, charts, devops, templating
  version: 1.0.0
  author: your-github-handle
---

# Helm Charts
## When to use · ## When not to use · ## Workflow · ## Best practices
## Checklist · ## Examples · ## Anti-patterns · ## Output format · ## References (optional)
```

**3. Check it and open a PR**

```bash
npm run check        # strict validator + tests — exactly what CI runs
```

## Improve an existing skill

Fastest way: open the skill on the [website](https://enigmavibes.github.io/skillforge/) and click **✎ Improve this skill** — it opens the file in GitHub's editor so you can propose a change from your browser. Bump `metadata.version` (e.g. `1.0.0` → `1.1.0`) when the change is meaningful.

## Quality bar (what reviewers look for)

- **Spec-compliant frontmatter** ([agentskills.io](https://agentskills.io)): `name` equals the folder name; `description` ≤ 1024 chars and states what the skill does **and** "Use when …".
- **Deep and specific**: workflows, thresholds, commands, real before/after examples. Aim for 120–260 lines (the validator requires ≥ 1,500 characters of body and warns above 500 lines — move long material into `references/`).
- **Original**: write it in your own words. Don't paste text from docs, books or other skill repos. Want to feature an existing third-party skill? Add it to `community/skills.json` instead (repo, path, license) — it's installed from its source.
- **Model-neutral**: instructions any capable model can follow.
- **Safe**: security skills are defensive only. Money, health and legal skills include a "general information, not professional advice" note and say when to see a professional.

## Packs

A pack is a JSON file in `packs/` listing skill names. Keep packs focused (6–12 skills) around a role or goal. The validator checks every skill exists.

## Code changes

- Zero runtime dependencies — Node core only (Node ≥ 18). Keep it that way.
- Add or update tests in `test/` for any behaviour change; run `npm test`.
- New install target? Add it to `src/targets.js` with a link to the tool's official docs in the PR.

By contributing, you agree your contribution is licensed under the MIT License.

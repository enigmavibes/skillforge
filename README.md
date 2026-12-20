<div align="center">

<a href="https://enigmavibes.github.io/skillforge/"><img src="assets/logo.svg" width="120" alt="skillforge logo" /></a>

# skillforge

### Expert skills for every AI.

<!-- AUTO:stats -->
**129 deep, open-source [Agent Skills](https://agentskills.io) across 15 domains.**
<!-- /AUTO:stats -->
Install one skill, a whole domain or your own pack into **Claude Code, Codex, Copilot, Cursor, Gemini, Windsurf, Zed** and 16 more AI tools with one command — or download it for any chat AI.

[![npm](https://img.shields.io/npm/v/@enigmavibes/skillforge?color=a855f7&label=npm&style=flat-square)](https://www.npmjs.com/package/@enigmavibes/skillforge)
[![CI](https://img.shields.io/github/actions/workflow/status/enigmavibes/skillforge/ci.yml?style=flat-square&label=CI)](https://github.com/enigmavibes/skillforge/actions/workflows/ci.yml)
![skills](https://img.shields.io/badge/skills-129-ec4899?style=flat-square)
![tools](https://img.shields.io/badge/AI%20tools-23-67e8f9?style=flat-square)
![dependencies](https://img.shields.io/badge/dependencies-0-4ade80?style=flat-square)
[![license](https://img.shields.io/badge/license-MIT-a78bfa?style=flat-square)](LICENSE)

**[🌐 Browse the catalog](https://enigmavibes.github.io/skillforge/)** · **[📦 Build a pack](https://enigmavibes.github.io/skillforge/#/builder)** · **[📖 Docs](https://enigmavibes.github.io/skillforge/#/docs)** · **[✍️ Contribute](CONTRIBUTING.md)**

<a href="https://enigmavibes.github.io/skillforge/"><img src="assets/og.png" alt="skillforge — deep skills, one command" width="100%" /></a>

</div>

## Quick start

```bash
npx @enigmavibes/skillforge add code-review                  # one skill (auto-detects your tool)
npx @enigmavibes/skillforge add pack:fullstack-web           # a curated pack
npx @enigmavibes/skillforge add domain:security --to cursor,claude
npx @enigmavibes/skillforge add gh:anthropics/skills/skills/frontend-design   # any skill on GitHub
```

No install needed thanks to `npx`. Prefer a global command? `npm i -g @enigmavibes/skillforge`, then `skillforge --help`.

**No terminal?** Every skill page on the [website](https://enigmavibes.github.io/skillforge/) gives the exact command for your tool, plus **⬇ .zip** (Claude.ai / ChatGPT upload), **⬇ .md** and **Copy prompt** (ChatGPT, Gemini, Le Chat, Perplexity, DeepSeek, local models…).

## What is a skill?

A skill is a folder containing a `SKILL.md`: YAML frontmatter (`name`, and a `description` saying *what it does and when to use it*) followed by Markdown instructions. That's the open [Agent Skills](https://agentskills.io) standard, read natively by most AI coding tools. Agents only load a skill when its description matches the task, so you can install dozens without bloating the context.

Every skillforge skill is an expert playbook — **When to use → Workflow → Best practices → Checklist → Examples (before/after) → Anti-patterns → Output format** — usually 120–200 lines of specific, opinionated guidance, validated in CI.

## Domains

<!-- AUTO:domains -->
| Domain | Skills | Examples |
| --- | ---: | --- |
| 💼 [Business](https://enigmavibes.github.io/skillforge/#/domains/business) | 7 | `accounting-basics`, `business-plan`, `consultative-selling`, `contracts`, … |
| 🚀 [Career & Leadership](https://enigmavibes.github.io/skillforge/#/domains/career) | 14 | `behavioral-interviews`, `conflict-resolution`, `effective-meetings`, `giving-feedback`, … |
| 🧠 [Data & AI](https://enigmavibes.github.io/skillforge/#/domains/data-ai) | 12 | `ab-testing`, `ai-agent-design`, `data-visualization`, `database-indexing`, … |
| 🎨 [Design](https://enigmavibes.github.io/skillforge/#/domains/design) | 6 | `color-palettes`, `design-systems`, `typography`, `user-interviews`, … |
| ☁️ [DevOps & Cloud](https://enigmavibes.github.io/skillforge/#/domains/devops-cloud) | 10 | `caching-strategy`, `ci-cd-pipelines`, `cloud-cost-optimization`, `dockerfile-best-practices`, … |
| 🛠️ [Software Engineering](https://enigmavibes.github.io/skillforge/#/domains/engineering) | 12 | `algorithmic-problem-solving`, `code-review`, `concurrency`, `error-handling`, … |
| 🔤 [Languages](https://enigmavibes.github.io/skillforge/#/domains/languages) | 9 | `go`, `java`, `javascript`, `python`, … |
| 🌿 [Life](https://enigmavibes.github.io/skillforge/#/domains/life) | 7 | `better-sleep`, `cooking-without-recipes`, `music-theory`, `photography`, … |
| 📣 [Marketing & Growth](https://enigmavibes.github.io/skillforge/#/domains/marketing) | 7 | `brand-positioning`, `copywriting`, `email-marketing`, `growth-experiments`, … |
| 💰 [Money](https://enigmavibes.github.io/skillforge/#/domains/money) | 4 | `budgeting`, `debt-payoff`, `long-term-investing`, `personal-finance` |
| 🧭 [Product](https://enigmavibes.github.io/skillforge/#/domains/product) | 7 | `agile-delivery`, `estimation`, `product-discovery`, `project-management`, … |
| ⚡ [Productivity & Learning](https://enigmavibes.github.io/skillforge/#/domains/productivity) | 11 | `building-habits`, `critical-thinking`, `decision-making`, `deep-work`, … |
| 🛡️ [Security](https://enigmavibes.github.io/skillforge/#/domains/security) | 6 | `dependency-security`, `privacy-by-design`, `secrets-management`, `secure-coding`, … |
| 🌐 [Web & Mobile](https://enigmavibes.github.io/skillforge/#/domains/web-mobile) | 10 | `authentication`, `css-layout`, `frontend-design`, `game-development`, … |
| ✍️ [Writing](https://enigmavibes.github.io/skillforge/#/domains/writing) | 7 | `academic-writing`, `clear-writing`, `creative-writing`, `editing-and-proofreading`, … |
<!-- /AUTO:domains -->

## Packs

<!-- AUTO:packs -->
| Pack | Install | Skills |
| --- | --- | ---: |
| 🧠 [AI engineer](https://enigmavibes.github.io/skillforge/#/packs/ai-engineer) | `pack:ai-engineer` | 8 |
| 🧩 [Backend & APIs](https://enigmavibes.github.io/skillforge/#/packs/backend-api) | `pack:backend-api` | 10 |
| 📣 [Content creator](https://enigmavibes.github.io/skillforge/#/packs/content-creator) | `pack:content-creator` | 8 |
| 📊 [Data scientist](https://enigmavibes.github.io/skillforge/#/packs/data-scientist) | `pack:data-scientist` | 8 |
| 🎨 [Product designer](https://enigmavibes.github.io/skillforge/#/packs/designer) | `pack:designer` | 8 |
| ☁️ [DevOps & SRE](https://enigmavibes.github.io/skillforge/#/packs/devops-sre) | `pack:devops-sre` | 10 |
| 🧾 [Freelancer](https://enigmavibes.github.io/skillforge/#/packs/freelancer) | `pack:freelancer` | 8 |
| 🌐 [Full-stack web](https://enigmavibes.github.io/skillforge/#/packs/fullstack-web) | `pack:fullstack-web` | 12 |
| 💼 [Job hunt](https://enigmavibes.github.io/skillforge/#/packs/job-hunt) | `pack:job-hunt` | 6 |
| 🌿 [Life balance](https://enigmavibes.github.io/skillforge/#/packs/life-balance) | `pack:life-balance` | 7 |
| 👥 [New manager](https://enigmavibes.github.io/skillforge/#/packs/new-manager) | `pack:new-manager` | 8 |
| 🧭 [Product manager](https://enigmavibes.github.io/skillforge/#/packs/product-manager) | `pack:product-manager` | 8 |
| 🛡️ [Security baseline](https://enigmavibes.github.io/skillforge/#/packs/security-baseline) | `pack:security-baseline` | 7 |
| ✨ [Starter kit](https://enigmavibes.github.io/skillforge/#/packs/starter) | `pack:starter` | 8 |
| 🚀 [Startup founder](https://enigmavibes.github.io/skillforge/#/packs/startup-founder) | `pack:startup-founder` | 9 |
| 🎓 [Student](https://enigmavibes.github.io/skillforge/#/packs/student) | `pack:student` | 8 |
<!-- /AUTO:packs -->

Build your own on the website: click **+ Pack** on any skill, then copy one command, download a `.zip`, or share the link.

## Supported tools

**Native Agent Skills** — the whole skill folder is installed:

<!-- AUTO:native -->
| Tool | Flag | Project | Global (`-g`) |
| --- | --- | --- | --- |
| Claude Code | `--to claude` | `.claude/skills/` | `~/.claude/skills/` |
| Universal (.agents/skills) | `--to universal` | `.agents/skills/` | `~/.agents/skills/` |
| OpenAI Codex | `--to codex` | `.agents/skills/` | `~/.agents/skills/` |
| GitHub Copilot | `--to copilot` | `.github/skills/` | `~/.copilot/skills/` |
| Cursor | `--to cursor` | `.cursor/skills/` | `~/.cursor/skills/` |
| Gemini CLI | `--to gemini` | `.gemini/skills/` | `~/.gemini/skills/` |
| Google Antigravity | `--to antigravity` | `.agents/skills/` | `~/.gemini/config/skills/` |
| Windsurf / Devin | `--to windsurf` | `.devin/skills/` | `~/.config/devin/skills/` |
| Cline | `--to cline` | `.cline/skills/` | `~/.cline/skills/` |
| Kiro | `--to kiro` | `.kiro/skills/` | `~/.kiro/skills/` |
| JetBrains Junie | `--to junie` | `.junie/skills/` | `~/.junie/skills/` |
| Zed | `--to zed` | `.agents/skills/` | `~/.agents/skills/` |
| OpenCode | `--to opencode` | `.opencode/skills/` | `~/.config/opencode/skills/` |
| Amp | `--to amp` | `.agents/skills/` | `~/.config/agents/skills/` |
| Goose | `--to goose` | `.agents/skills/` | `~/.agents/skills/` |
| Mistral Vibe | `--to vibe` | `.vibe/skills/` | `~/.vibe/skills/` |
| Roo Code | `--to roo` | `.roo/skills/` | `~/.roo/skills/` |
| Continue | `--to continue` | `.continue/skills/` | `~/.continue/skills/` |
<!-- /AUTO:native -->

**Rules, instructions & files** — converted to the format the tool expects:

<!-- AUTO:other -->
| Target | Flag | Location | Kind |
| --- | --- | --- | --- |
| Cursor rules (.mdc) | `--to cursor-rules` | `.cursor/rules/` | rules |
| AGENTS.md | `--to agents` | `AGENTS.md` | append |
| Aider | `--to aider` | `CONVENTIONS.md` | append |
| Markdown files | `--to md` | `skills/` | files |
| ZIP (Claude.ai / ChatGPT upload) | `--to zip` | `./` | zip |
<!-- /AUTO:other -->

Without `--to`, skillforge installs for every tool it detects in the current folder (`.claude/`, `.cursor/`, `.agents/`, `AGENTS.md`…) and falls back to Claude Code. Run `skillforge targets` to see what's detected. The shared `.agents/skills/` folder (`--to universal`) is read by most tools at once.

## CLI

| Command | What it does |
| --- | --- |
| `add <items…>` | Install skills, `domain:<id>`, `pack:<id>`, `gh:owner/repo/path`, a GitHub URL or a local folder |
| `remove <skill…>` · `installed` | Uninstall · list what's installed |
| `search <query>` · `show <skill>` | Ranked search (`-d`, `-n`, `--json`) · read a skill (`--raw`) |
| `list` · `domains` · `packs [id]` · `targets` · `community` | Browse |
| `use <query or skills…>` | Print skills as model context: `--format markdown, claude, openai, gemini, mistral, ollama, json, raw` |
| `export <items…> -o file` | Write a `.zip`, `.md` or `.json` bundle |
| `new <domain> <name>` · `validate` · `build` | Contributor tools |

Options for `add` / `remove`: `--to <tool[,tool]>`, `-g/--global`, `--dir <path>`, `--force`, `--dry-run`.

## Library API

```js
import { skillsFor, search, render, getSkill } from '@enigmavibes/skillforge';

const { system } = skillsFor('review this Dockerfile', { format: 'claude', limit: 2 }); // Anthropic
const messages   = skillsFor('plan an A/B test', { format: 'openai' });                // OpenAI / Mistral
const gemini     = skillsFor('write a cold email', { format: 'gemini' });              // Google
```

## Community skills

The [Community page](https://enigmavibes.github.io/skillforge/#/community) lists great skills from other open-source collections (Anthropic, OpenAI, obra/superpowers, Vercel, Hugging Face, Trail of Bits…), each installable in one line straight from its source repository. They stay under their authors' licenses — skillforge only links to them.

## Contributing

Adding a skill takes three steps — see **[CONTRIBUTING.md](CONTRIBUTING.md)**:

```bash
npm run new -- devops-cloud helm-charts   # scaffolds skills/devops-cloud/helm-charts/SKILL.md
# fill in the template sections, then:
npm run check                             # strict validation + tests, same as CI
```

Every skill page also has an **✎ Improve this skill** button that opens the file in GitHub's web editor.

## License

MIT © [enigmavibes](https://github.com/enigmavibes). Product names and logos are trademarks of their respective owners, shown only to indicate compatibility; skillforge is not affiliated with or endorsed by them.

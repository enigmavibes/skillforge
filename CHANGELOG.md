# Changelog

All notable changes to this project are documented here. Format: [Keep a Changelog](https://keepachangelog.com/).

## [1.0.0] - 2026-12-21

A complete rewrite.

### Added
- **129 deep skills across 15 domains**, rewritten from scratch as expert playbooks (When to use, Workflow, Best practices, Checklist, Examples, Anti-patterns, Output format) — 120–210 lines each.
- **Agent Skills standard**: every skill is a `skills/<domain>/<name>/SKILL.md` folder (agentskills.io), so it works natively in Claude Code, Codex, Copilot, Cursor, Gemini, Windsurf, Zed, Kiro, Junie, OpenCode, Amp, Goose, Roo, Continue, Mistral Vibe and more.
- `skillforge add` installs a skill, a whole `domain:<id>`, a curated `pack:<id>`, any skill from GitHub (`gh:owner/repo/path` or URL) or a local folder — into **23 targets** (native skills folders, Cursor rules, AGENTS.md, Aider, Markdown, ZIP), auto-detecting the tools in your project. Also `remove`, `installed`, `export`, `targets`, `packs`, `domains`, `community`.
- **16 curated packs** (full-stack web, AI engineer, DevOps & SRE, startup founder, job hunt, student…).
- **Community registry**: 75 verified skills from other open-source collections, installable from their source.
- `use --format` now supports `claude`, `openai`, `gemini`, `mistral`, `ollama`, `markdown`, `json`, `raw`.
- Zero-dependency ZIP writer (Claude.ai / ChatGPT skill upload) and GitHub fetcher.
- **New website**: catalog, skill pages with per-tool install commands and tool logos, chat-app instructions, `.zip` / `.md` downloads, copy-as-prompt, domain and pack pages, pack builder with share links, command palette, docs.
- **New logo** and social image.
- Strict validator (spec + quality bar), 21 tests, CI on Linux/macOS/Windows × Node 18–24, automatic website deployment, issue forms.

### Changed
- Contributor workflow: no generated files to commit; `npm run new`, `npm run check`.

## [0.1.0] - 2026-12-20
- Initial release: 105 short skills, search, render, CLI, web catalog.

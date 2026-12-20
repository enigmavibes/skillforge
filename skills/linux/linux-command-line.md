---
name: Linux Command Line
slug: linux-command-line
domain: linux
description: Work efficiently and safely in the shell.
keywords: linux, shell, bash, terminal, cli
models: all
version: 1.0.0
---

## When to use
Operating a Linux/Unix system from the terminal.

## Practices
- Compose small tools with pipes: `grep | sort | uniq -c | sort -rn`.
- Quote variables ("$var") to survive spaces; prefer `set -euo pipefail` in scripts.
- Inspect before destructive ops; use `--dry-run`/`-i` where available.
- Find big files: `du -sh * | sort -h`; follow logs: `tail -f`.

## Pitfalls
- `rm -rf` with an unset variable; parsing `ls` output; running as root by habit.

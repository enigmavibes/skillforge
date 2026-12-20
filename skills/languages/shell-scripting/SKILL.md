---
name: shell-scripting
description: Write robust, portable Bash scripts with strict mode, correct quoting, arrays, traps for cleanup, argument parsing and ShellCheck-clean code, and know when to switch to Python. Use when writing or reviewing shell scripts, automating CLI tasks, writing CI or install scripts, or debugging scripts that break on spaces, empty variables or failures.
license: MIT
metadata:
  title: Shell Scripting
  topic: bash
  tags: bash, shell, scripting, shellcheck, automation, posix, cli
  version: 1.0.0
  author: enigmavibes
---

# Shell Scripting

Write shell scripts that fail loudly, handle any filename, clean up after themselves and pass ShellCheck. Shell is excellent glue for running programs and wiring pipes; it is a poor language for data structures, arithmetic-heavy logic or anything over a couple hundred lines. Know the boundary and switch to Python (or Go) before the script becomes unmaintainable.

## When to use

- Writing Bash scripts for automation, CI steps, deployment, backups, developer tooling.
- Reviewing scripts that misbehave on filenames with spaces, empty variables or partial failures.
- Writing installers or entrypoints that must run on minimal systems (`sh`, BusyBox, Alpine).
- Converting a fragile one-liner into a maintainable script.

## When not to use

- Logic with nested data, JSON manipulation beyond `jq`, retries with backoff, or > ~200 lines → `python`.
- Container entrypoint and image concerns → `dockerfile-best-practices`.
- PowerShell on Windows → different language and idioms.

## Workflow

1. **Choose the interpreter honestly.** `#!/usr/bin/env bash` if you use Bash features (arrays, `[[ ]]`, `local`); `#!/bin/sh` only for strictly POSIX scripts (Alpine/BusyBox, Debian `dash`). Note macOS ships Bash 3.2 — avoid `mapfile`, associative arrays and `${var,,}` there or require a newer Bash.
2. **Start with strict mode and a `main` function** (template below).
3. **Parse arguments** with `getopts` (short flags) or a `while`/`case` loop (long flags); print `usage` on `-h` and on errors.
4. **Quote every expansion**, use arrays for lists of arguments, and `--` before filenames passed to commands.
5. **Add cleanup with `trap`** for temp files and background processes.
6. **Lint and test:** `shellcheck script.sh` (zero warnings or justified `# shellcheck disable=SCxxxx` with a reason), `shfmt -d -i 2`, and test with bats-core or a small harness, including paths with spaces.

## Best practices

### Safety defaults

- **`set -Eeuo pipefail`.** `-e` exits on error, `-u` fails on unset variables, `-o pipefail` makes a pipeline fail if any stage fails, `-E` propagates the ERR trap into functions.
- **Know where `-e` does not fire:** inside `if`/`while` conditions, left of `&&`/`||`, in command substitutions inside `local x=$(…)` (the `local` succeeds). Declare then assign: `local out; out=$(cmd)`.
- **Set `IFS=$'\n\t'`** only if you understand the consequences; proper quoting is the real fix.
- **Fail with a message:** a `die() { printf '%s\n' "$*" >&2; exit 1; }` helper; errors to stderr, data to stdout.
- **Exit codes mean something:** 0 success, 1 general failure, 2 usage error; document others.

### Quoting and expansion

- **Quote every variable and command substitution:** `"$file"`, `"$(pwd)"`, `"${array[@]}"`. Unquoted expansions undergo word splitting and globbing.
- **Use `$(…)`, never backticks.**
- **Use arrays to build commands:** `args=(--verbose --output "$out"); tool "${args[@]}"`. Never build commands in a string and `eval` them.
- **Defaults and required values:** `${PORT:-8080}`, `${API_URL:?API_URL must be set}`.
- **`printf` over `echo`** for anything that may start with `-` or contain backslashes.
- **`[[ … ]]` in Bash** for tests (no word splitting, supports `=~` and `&&`); `[ … ]` with quoted operands in POSIX sh.

### Files and loops

- **Never parse `ls`.** Use globs (`for f in ./*.log`) with `shopt -s nullglob` so an empty match yields nothing instead of the literal pattern.
- **Read lines safely:** `while IFS= read -r line; do …; done < "$file"`.
- **Handle any filename with NUL delimiters:** `find . -name '*.tmp' -print0 | xargs -0 rm --` or `while IFS= read -r -d '' f`.
- **Temporary files with `mktemp`** and a cleanup trap; never fixed paths like `/tmp/out.txt` (races, symlink attacks).
- **Avoid a pipe into `while` when you need variables afterwards** (the loop runs in a subshell); use `< <(cmd)` process substitution.

### Traps and processes

- **`trap cleanup EXIT`** runs on normal exit, errors and most signals; make `cleanup` idempotent.
- **`trap 'echo "error on line $LINENO" >&2' ERR`** gives a location for failures.
- **Kill background jobs on exit** (`kill $(jobs -p) 2>/dev/null`) and `wait` for those you start.
- **Use `exec "$@"`** at the end of entrypoint scripts so the real process receives signals.

### Portability and tools

- **GNU vs BSD differences:** `sed -i` (needs `-i ''` on macOS), `date -d` vs `date -j`, `readlink -f`, `grep -P`. Test on both or require GNU tools explicitly.
- **Check dependencies up front:** `command -v jq >/dev/null || die "jq is required"`.
- **Use `jq` for JSON,** never `grep`/`sed` on JSON.
- **Idempotency:** scripts that provision or deploy should be safe to re-run (`mkdir -p`, check before create).

### When to switch to Python

Switch when you need any of: data structures beyond flat arrays, JSON/YAML transformation beyond a `jq` filter, floating-point math, HTTP with retries, unit-tested business logic, cross-platform support including Windows, or the script passes ~150–200 lines.

## Checklist

- [ ] Correct shebang (`bash` vs `sh`) for the features used.
- [ ] `set -Eeuo pipefail` and a `main "$@"` entry point.
- [ ] Every expansion quoted; arrays used for argument lists; no `eval`.
- [ ] `usage` text, argument validation, errors on stderr with non-zero exit.
- [ ] Temp files via `mktemp` with `trap … EXIT` cleanup.
- [ ] No parsing of `ls`; NUL-safe loops for arbitrary filenames.
- [ ] Required tools checked with `command -v`.
- [ ] ShellCheck and shfmt clean; tested with paths containing spaces.

## Examples

### Before

```bash
#!/bin/bash
cd $1
for f in `ls *.log`; do
  gzip $f
done
cp *.gz /backup/$(date +%F)
rm -rf $TMPDIR/work
```

Breaks on spaces, continues after a failed `cd` (and then gzips the wrong directory), and `rm -rf /work` runs if `TMPDIR` is unset.

### After

```bash
#!/usr/bin/env bash
set -Eeuo pipefail
shopt -s nullglob

usage() { printf 'Usage: %s [-n] <log-dir> <backup-root>\n' "${0##*/}" >&2; exit 2; }
die()   { printf 'error: %s\n' "$*" >&2; exit 1; }

main() {
  local dry_run=false
  while getopts ':nh' opt; do
    case $opt in
      n) dry_run=true ;;
      h|*) usage ;;
    esac
  done
  shift $((OPTIND - 1))
  [[ $# -eq 2 ]] || usage

  local log_dir=$1 backup_root=$2
  [[ -d $log_dir ]] || die "not a directory: $log_dir"
  command -v gzip >/dev/null || die "gzip is required"

  local work
  work=$(mktemp -d)
  trap 'rm -rf -- "$work"' EXIT

  local files=("$log_dir"/*.log)
  (( ${#files[@]} )) || { printf 'nothing to do\n'; return 0; }

  for f in "${files[@]}"; do
    if $dry_run; then printf 'would compress %s\n' "$f"; continue; fi
    gzip -c -- "$f" > "$work/${f##*/}.gz"
  done

  local dest
  dest="$backup_root/$(date +%F)"
  mkdir -p -- "$dest"
  $dry_run || cp -- "$work"/*.gz "$dest"/
}

main "$@"
```

## Anti-patterns

- ❌ `for f in $(ls)` → ✅ `for f in ./*` with `nullglob`.
- ❌ `rm -rf $DIR/` with a possibly empty variable → ✅ `rm -rf -- "${DIR:?}/"`.
- ❌ `cmd="tool $opts"; eval $cmd` → ✅ `args=(…); tool "${args[@]}"`.
- ❌ `cat file | grep x | wc -l` → ✅ `grep -c x file`.
- ❌ `local out=$(may_fail)` hiding the exit status → ✅ `local out; out=$(may_fail)`.
- ❌ Fixed temp paths in `/tmp` → ✅ `mktemp` plus a trap.
- ❌ Parsing JSON with `grep`/`awk` → ✅ `jq`.
- ❌ A 600-line Bash "application" → ✅ a Python CLI with tests.

## Output format

Give the complete script with shebang, strict mode, `usage`, and `main "$@"`; then the ShellCheck command and 2–3 example invocations. When reviewing, list each problem with the line, what input breaks it (e.g. "a filename containing a space"), and the fix. If the task belongs in Python, say so and explain why in one or two sentences before offering either.

## References

- GNU Bash Reference Manual
- ShellCheck wiki (one page per SC code)
- Greg's Wiki (BashFAQ and BashPitfalls)
- POSIX Shell Command Language specification

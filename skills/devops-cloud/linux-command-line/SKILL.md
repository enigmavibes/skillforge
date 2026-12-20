---
name: linux-command-line
description: Use the Linux shell efficiently and safely — composing pipes with find, grep, awk, sed and xargs, managing processes and permissions, inspecting networking, and troubleshooting a misbehaving server step by step. Use when writing or explaining shell commands or scripts, debugging a Linux box (disk full, high load, port issues), or reviewing a command before running it.
license: MIT
metadata:
  title: Linux Command Line
  topic: linux
  tags: linux, bash, shell, cli, sysadmin, troubleshooting, devops
  version: 1.0.0
  author: enigmavibes
---

# Linux Command Line

Give commands that are correct on the first run, safe on real data and explained just enough to be learned. Prefer composable standard tools, preview before mutating, quote everything, and handle filenames with spaces. When troubleshooting, follow a method (load → CPU → memory → disk → network → logs) instead of guessing.

## When to use

- The user needs a one-liner or a short script to search, transform, move or clean files.
- Diagnosing a Linux host: high load, out of memory, disk full, service won't start, port unreachable.
- Explaining or reviewing a command before it is run (especially with `rm`, `chmod`, `dd`, `sed -i`).
- Writing robust Bash scripts.

## When not to use

- Container image construction → use `dockerfile-best-practices`.
- Kubernetes debugging with `kubectl` → use `kubernetes-deployments`.
- Building dashboards/alerts for hosts → use `observability`.

## Workflow

1. **Clarify the environment.** Distro, shell (bash/zsh/sh), GNU vs BSD/macOS tools (flags differ: `sed -i ''` on macOS), root or not, production or not.
2. **Read-only first.** Build the selection (`find … -print`, `grep -l`), inspect the result, count it (`| wc -l`).
3. **Then mutate**, with the same selection, in the safest form (`-exec … +`, `xargs -0`, `mv -n`, `cp -a`, backups via `sed -i.bak`).
4. **Explain each stage** of a pipeline briefly and flag destructive parts.
5. **For scripts:** strict mode, quoting, `shellcheck`, idempotency, clear exit codes.
6. **For troubleshooting:** gather facts with the standard sequence below, form a hypothesis, test it, then fix.

## Best practices

### Safety

- **Quote every variable and path:** `"$file"`, `"${dir}/out"`. Unquoted expansions split on spaces and expand globs.
- **Dry-run destructive commands.** Replace `-delete`/`rm` with `-print`/`ls` first; use `echo` before `xargs rm`; `rsync --dry-run`.
- **Guard `rm -rf`:** `rm -rf -- "${dir:?}/"*` fails if `dir` is empty instead of wiping `/`. Never `rm -rf $VAR/` unquoted.
- **Use `--` to end options** when filenames may start with `-`.
- **Null-delimit file lists:** `find … -print0 | xargs -0 …` or `find … -exec cmd {} +`.
- **Avoid `chmod -R 777` and `curl … | sudo bash`.** Grant the specific permission; download, inspect and verify checksums before running installers.
- **Use `sudo` for the single command that needs it**, not `sudo su` sessions.

### Text processing

- **`grep`:** `-r` recursive, `-n` line numbers, `-i` case-insensitive, `-l` files only, `-v` invert, `-E` extended regex, `-F` fixed strings (fast, no regex surprises), `-w` whole word. Prefer `ripgrep` (`rg`) when available — respects `.gitignore`, much faster.
- **`awk` for columns and aggregation:** `awk '{s[$1]+=$3} END {for (k in s) print k, s[k]}'`; set separators with `-F','`.
- **`sed` for stream edits:** `sed -E 's/old/new/g'`; in place with a backup `sed -i.bak`. For structured data use `jq` (JSON), `yq` (YAML), `csvkit`/`mlr` (CSV) instead of regex.
- **Classic pipeline:** `sort | uniq -c | sort -rn | head` to rank occurrences.

### Files and disk

- **Find by age/size/type:** `find /var/log -type f -name '*.log' -mtime +14 -size +100M`.
- **Disk full:** `df -h` (space) and `df -i` (inodes), then `du -xh --max-depth=1 / | sort -h` or `ncdu -x /`. Check deleted-but-open files: `lsof +L1` (space only frees when the process restarts or the file is truncated).
- **Copy preserving metadata:** `cp -a`, `rsync -aHAX --info=progress2`.
- **Archive:** `tar -czf out.tgz dir/`, list with `tar -tzf`, extract to a target with `-C`.

### Processes and services

- **Inspect:** `ps aux --sort=-%cpu | head`, `top`/`htop`, `pgrep -af name`, `pstree -p`.
- **Signal politely first:** `kill PID` (SIGTERM), wait, then `kill -9` only if stuck — SIGKILL skips cleanup.
- **systemd:** `systemctl status svc`, `journalctl -u svc -n 200 --no-pager`, `journalctl -u svc -f`, `systemctl daemon-reload` after editing units.
- **Long jobs survive logout** with `tmux`/`screen` or `nohup cmd > out.log 2>&1 &`.

### Permissions

- **Read `ls -l` correctly:** owner/group/other `rwx`; directories need `x` to be entered. Use octal deliberately: `644` files, `755` directories/executables, `600` secrets (SSH keys).
- **Change ownership, not world-permissions:** `chown -R app:app /srv/app`.
- **Find risky perms:** `find / -xdev -perm -0002 -type f` (world-writable), `find / -xdev -perm -4000` (setuid).

### Networking

- **Listening ports and owners:** `ss -tulpn`.
- **Reachability:** `ping`, `curl -v --max-time 5 https://host/health`, `nc -vz host 5432`, `traceroute`/`mtr`.
- **DNS:** `dig +short name`, `dig @8.8.8.8 name`, check `/etc/resolv.conf`.
- **TLS:** `openssl s_client -connect host:443 -servername host` to see certificates and expiry.

### Scripting

- **Strict mode:** `set -euo pipefail` and `IFS=$'\n\t'` at the top; `trap 'cleanup' EXIT` for temp files created with `mktemp`.
- **Run `shellcheck`** on every script; fix all warnings.
- **Prefer `$(…)` over backticks, `[[ … ]]` over `[ … ]` in bash, and functions with `local` variables.**
- **When a script exceeds ~100 lines or needs data structures,** switch to Python.

## Checklist

- [ ] Environment known (GNU vs BSD, shell, privileges, prod or not).
- [ ] Selection previewed and counted before any mutation.
- [ ] All variables and paths quoted; `--` used where needed; null-delimited lists.
- [ ] Destructive steps flagged, with a backup or dry-run option.
- [ ] No `777`, no piping unknown scripts to a root shell.
- [ ] Scripts use strict mode, `trap` cleanup and pass `shellcheck`.
- [ ] Troubleshooting followed load → CPU → memory → disk → network → logs.

## Examples

### Delete old logs safely

```bash
# 1. Preview and count
find /var/log/myapp -type f -name '*.log' -mtime +14 -print | tee /tmp/to-delete.txt | wc -l
# 2. Delete exactly that selection
find /var/log/myapp -type f -name '*.log' -mtime +14 -delete
```

### Top 10 client IPs returning 5xx in an nginx log

```bash
awk '$9 ~ /^5/ {print $1}' /var/log/nginx/access.log | sort | uniq -c | sort -rn | head -10
```

### Rename across files with a backup

```bash
grep -rlF 'old_api_url' src/ | xargs -d '\n' sed -i.bak 's#old_api_url#new_api_url#g'
```

### "The server is slow" — first 60 seconds

```bash
uptime                       # load averages vs CPU count (nproc)
dmesg -T | tail -30          # OOM kills, disk/NIC errors
vmstat 1 5                   # run queue (r), swap in/out (si/so), iowait (wa)
free -h                      # available memory, swap use
iostat -xz 1 3               # disk %util and await
df -h && df -i               # space and inodes
ss -s                        # socket summary
ps aux --sort=-%mem | head   # top memory users
journalctl -p err -S -1h     # errors in the last hour
```

Interpretation: high `wa` + disk `%util` near 100% → I/O bound; `si/so` non-zero → memory pressure; load ≫ `nproc` with low CPU use → processes blocked on I/O.

## Anti-patterns

- ❌ `for f in $(ls *.txt)` → ✅ `for f in ./*.txt; do …; done` (or `find -print0`).
- ❌ `cat file | grep x` → ✅ `grep x file`.
- ❌ `rm -rf $DIR/*` → ✅ `rm -rf -- "${DIR:?}"/*` after previewing.
- ❌ `chmod -R 777` to fix "permission denied" → ✅ correct owner/group and minimal mode.
- ❌ `kill -9` as the first move → ✅ SIGTERM, wait, then escalate.
- ❌ Parsing JSON with `grep`/`sed` → ✅ `jq`.
- ❌ Editing config in place with no backup → ✅ `sed -i.bak` or copy first, then validate (`nginx -t`, `sshd -t`).

## Output format

Give the command(s) in a fenced `bash` block, then a short breakdown of each pipeline stage, then explicit warnings for anything destructive or GNU/BSD-specific. For troubleshooting, present: commands run in order → what each result means → likely cause → fix → how to verify. Keep it copy-pasteable and avoid prompts (`$`) inside code blocks.

## References

- GNU Coreutils, findutils, grep, sed and gawk manuals
- The Linux Command Line (William Shotts)
- Brendan Gregg, "Linux Performance Analysis in 60,000 Milliseconds"
- ShellCheck wiki

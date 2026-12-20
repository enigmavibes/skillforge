---
name: regex
description: Write correct, readable and safe regular expressions using anchors, precise character classes, lazy or possessive quantifiers, named groups and tests, while avoiding catastrophic backtracking and knowing when a parser is the better tool. Use when writing, debugging, explaining or reviewing a regex, or validating and extracting text patterns.
license: MIT
metadata:
  title: Regular Expressions
  topic: regex
  tags: regex, regular-expressions, parsing, validation, text, pcre, redos
  version: 1.0.0
  author: enigmavibes
---

# Regular Expressions

Write regexes that match exactly what is intended — no more, no less — and that a colleague can read six months later. Anchor them, use the narrowest character class that works, name the groups you extract, test against both matching and non-matching inputs, and refuse to use regex for nested or context-sensitive formats (HTML, JSON, full email RFC grammar, programming languages).

## When to use

- Validating a constrained format (ID, slug, version string, postcode, log line).
- Extracting fields from semi-structured text: logs, filenames, CLI output.
- Search-and-replace across a codebase or document.
- Explaining or debugging a regex that "matches too much" or "hangs".
- Reviewing regexes for ReDoS risk in code that handles user input.

## When not to use

- HTML/XML, JSON, YAML, CSV with quoting, source code → use a real parser.
- Dates and numbers that need semantic validation (Feb 30, ranges) → parse, then check.
- Email validation beyond "has one @ and a dot in the domain" → send a confirmation email instead.
- Shell-level text plumbing where `cut`/`awk` is clearer → `shell-scripting`.

## Workflow

1. **Identify the engine.** JavaScript, Python `re`, PCRE2 (PHP, grep -P), Java, .NET, Go/Rust `regex` (RE2-style, no backreferences or lookaround, linear time), POSIX ERE (`grep -E`, `sed -E`). Features differ.
2. **Write example inputs first:** at least 5 that must match and 5 that must not, including edge cases (empty string, trailing newline, Unicode, very long input).
3. **Build the pattern incrementally,** anchored, testing each piece in a tool like regex101 with the right flavour selected.
4. **Make it readable:** named groups, verbose/extended mode with comments for anything over ~40 characters, or compose from named sub-patterns in code.
5. **Check performance:** look for nested or adjacent overlapping quantifiers; test with a 10–50 KB adversarial input.
6. **Commit with tests** — a table of inputs and expected matches/captures.

## Best practices

### Precision

- **Anchor validation patterns.** `^…$` (or `\A…\z` in Python/Ruby/PCRE to avoid `$` matching before a final newline). In Python, prefer `re.fullmatch`. Without anchors, `\d{3}` "validates" `abc12345xyz`.
- **Use the narrowest class:** `[0-9]` or `\d` (note: `\d` matches all Unicode digits in Python 3 and .NET by default — use `[0-9]` or the ASCII flag for strict ASCII), `[A-Za-z]`, `[^"]*` instead of `.*` between delimiters.
- **Escape metacharacters** (`. * + ? ( ) [ ] { } | ^ $ \`) and build patterns from user strings with `re.escape` / an escape helper, never raw concatenation.
- **Be explicit about case and multiline:** flags `i`, `m` (anchors per line), `s` (dot matches newline), `u`/`v` in JavaScript for Unicode-aware matching.
- **Limit repetition:** `{1,64}` instead of `+` when the format has a maximum length — it documents the rule and caps work.

### Readability

- **Named groups** — `(?<year>\d{4})` (JS, PCRE, .NET, Java) or `(?P<year>\d{4})` (Python) — beat counting parentheses.
- **Non-capturing groups `(?:…)`** for grouping without extraction; fewer captures, clearer intent.
- **Verbose mode** (`re.VERBOSE` / `(?x)`) with one component per line and comments.
- **Compose:** `const OCTET = '(?:25[0-5]|2[0-4]\\d|1?\\d?\\d)'` then build the IPv4 pattern from it.
- **Precompile** reused patterns at module level (`re.compile`, a constant `RegExp`).

### Quantifiers and backtracking

- **Greedy (`*`, `+`) takes as much as possible; lazy (`*?`, `+?`) as little.** Prefer a negated class over laziness: `"[^"]*"` is faster and clearer than `".*?"`.
- **Catastrophic backtracking (ReDoS) comes from ambiguity:** nested quantifiers `(a+)+`, alternations that overlap `(a|ab)*`, or adjacent quantified tokens that can match the same characters `\s*\s*`, `.*.*`. One crafted input can pin a CPU for minutes.
- **Remove ambiguity** so each character can be consumed in only one way; use possessive quantifiers (`a++`) or atomic groups (`(?>…)`) where supported (PCRE, Java, .NET, Python 3.11+).
- **For untrusted input, prefer a linear-time engine** (RE2, Go, Rust `regex`, .NET `RegexOptions.NonBacktracking`) and/or a match timeout (.NET `matchTimeout`, input length caps).

### Lookaround and backreferences

- **Lookahead `(?=…)` / `(?!…)` and lookbehind `(?<=…)` / `(?<!…)`** assert without consuming. Use sparingly: password rules as several lookaheads are hard to read — validate them as separate checks in code with separate error messages.
- **Backreferences `\1` / `\k<name>`** match repeated text (e.g. doubled words) but are unavailable in RE2-style engines.

### Replacement

- **Use replacement callbacks for logic** rather than cramming conditions into the pattern.
- **Mind replacement syntax:** `$1`/`$<name>` (JS, .NET, Java), `\1`/`\g<name>` (Python). A literal `$` in the replacement must be escaped.
- **Use word boundaries `\b`** in rename/replace operations to avoid hitting substrings (`\buser\b` not `user`), and remember `\b` is ASCII-based in some engines.

## Checklist

- [ ] Engine/flavour identified; only supported features used.
- [ ] Validation patterns fully anchored (or `fullmatch`).
- [ ] Character classes as narrow as the format allows; no stray `.*`.
- [ ] User-provided fragments escaped.
- [ ] No nested or overlapping quantifiers; tested with a long adversarial input.
- [ ] Named groups for extracted fields; verbose mode or composition for long patterns.
- [ ] Unit tests cover matching, non-matching and edge cases (empty, newline, Unicode, max length).
- [ ] A parser was considered for nested or semantic formats.

## Examples

### Before: unanchored and vulnerable

```js
const semver = /\d+\.\d+\.\d+.*/;            // matches "version 1.2.3-anything goes"
const emailish = /^([a-zA-Z0-9]+)*@example\.com$/; // nested quantifier → ReDoS
```

### After: anchored, named, bounded

```js
const SEMVER = /^(?<major>0|[1-9]\d*)\.(?<minor>0|[1-9]\d*)\.(?<patch>0|[1-9]\d*)(?:-(?<pre>[0-9A-Za-z.-]{1,64}))?$/;
const m = SEMVER.exec('2.14.0-rc.1');
// m.groups → { major: '2', minor: '14', patch: '0', pre: 'rc.1' }

const EXAMPLE_USER = /^[A-Za-z0-9._%+-]{1,64}@example\.com$/; // one quantifier, no ambiguity
```

### Readable log parsing in Python

```python
import re

LOG_LINE = re.compile(r"""
    ^(?P<ts>\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?Z)   # ISO-8601 UTC timestamp
    \s+(?P<level>DEBUG|INFO|WARN|ERROR)                       # log level
    \s+\[(?P<service>[a-z0-9-]{1,40})\]                       # service name
    \s+(?P<msg>.*)$                                           # rest of the line
""", re.VERBOSE)

m = LOG_LINE.fullmatch("2026-03-01T10:15:00Z ERROR [billing-api] charge failed")
assert m and m["level"] == "ERROR" and m["service"] == "billing-api"
```

### Test table

```python
import re
import pytest

SEMVER = re.compile(r"(?P<major>0|[1-9]\d*)\.(?P<minor>0|[1-9]\d*)\.(?P<patch>0|[1-9]\d*)"
                    r"(?:-(?P<pre>[0-9A-Za-z.-]{1,64}))?", re.ASCII)

@pytest.mark.parametrize("s,ok", [("1.2.3", True), ("01.2.3", False), ("1.2", False),
                                  ("1.2.3-rc.1", True), ("1.2.3\n", False), ("", False)])
def test_semver(s, ok):
    assert bool(SEMVER.fullmatch(s)) is ok
```

## Anti-patterns

- ❌ `\d{3}-\d{4}` for validation → ✅ `^\d{3}-\d{4}$` / `fullmatch`.
- ❌ `".*"` to match a quoted string → ✅ `"[^"\\]*(?:\\.[^"\\]*)*"` (handles escapes) or a parser.
- ❌ `(\w+\s?)+$` on user input → ✅ `^\w+(?:\s\w+)*$` with a length cap, or a linear engine.
- ❌ One 300-character password regex → ✅ separate checks with specific error messages.
- ❌ Parsing HTML with regex → ✅ an HTML parser (DOMParser, BeautifulSoup, html5ever).
- ❌ Building a pattern by concatenating user input → ✅ escape it first.
- ❌ Untested regex in production → ✅ a test table with positive and negative cases.

## Output format

Give the pattern in a code block for the target engine, then a breakdown table (component → meaning), the flags used, 3–5 matching and non-matching examples, and any ReDoS or flavour caveats. When debugging, show the specific input that misbehaves and explain step by step why the engine matches or fails. Offer a non-regex alternative when the input is nested or semantic.

## References

- "Mastering Regular Expressions" by Jeffrey Friedl
- Language references: MDN RegExp, Python `re`, PCRE2, RE2 syntax
- OWASP guidance on Regular Expression Denial of Service (ReDoS)
- regular-expressions.info

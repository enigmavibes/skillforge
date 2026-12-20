---
name: Taming Regular Expressions
slug: taming-regular-expressions
domain: regex
description: Write regex that is correct and maintainable.
keywords: regex, regular expression, pattern, matching
models: all
version: 1.0.0
---

## When to use
Matching or extracting text patterns.

## Practices
- Anchor when you mean it (`^`, `$`, `\b`); prefer explicit char classes.
- Use non-greedy `*?`/`+?` when matching up to a delimiter.
- Name/comment complex patterns (verbose mode) and test with real samples.
- Don't parse HTML/JSON/emails with regex — use a real parser.

## Pitfalls
- Catastrophic backtracking from nested quantifiers (`(a+)+`).
- Forgetting to escape `. ( ) [ ] { } + * ?`.

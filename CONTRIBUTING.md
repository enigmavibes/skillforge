# Contributing to skillforge

Thanks for helping build the library! The most valuable contribution is **new, high-quality skills** — and improvements to existing ones.

## Add or improve a skill

1. Scaffold it: `node bin/skillforge.js new <domain> "Skill Name"`
   (or copy an existing file under `skills/<domain>/`).
2. Edit `skills/<domain>/<slug>.md`. Keep it:
   - **Specific & actionable** — concrete practices, not platitudes.
   - **Concise** — a focused `## When to use`, a few bullet practices, and `## Pitfalls`.
   - **Model-neutral** — advice for a task, not for one vendor.
3. Fill the frontmatter: `name`, `slug`, `domain`, `description`, `keywords`, `models` (`all` or a comma list), `version`.
4. Validate and rebuild: `node bin/skillforge.js validate && node bin/skillforge.js build`.
5. Run the tests: `npm test`.
6. Commit the `.md` file **and** the regenerated `index.json` / `docs/skills.json`, then open a PR.

## Quality bar

- Every claim should be something an expert would actually tell a beginner.
- Prefer depth in a domain (several great skills) over thin filler.
- No medical, legal or financial advice stated as fact — add the "(Not X advice.)" note where relevant.
- Keep it original; don't paste copyrighted text.

## Code changes

- Zero runtime dependencies — Node core only. Keep it that way.
- Add a test for any behaviour change (`test/skillforge.test.js`).
- `npm test` must pass on Node 18/20/22.

By contributing you agree your work is licensed under the MIT License.

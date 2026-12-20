// Validation: Agent Skills spec compliance + skillforge quality bar.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { loadSkills, loadPacks, ROOT } from './skills.js';

export const NAME_RE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
export const MIN_BODY = 1500; // characters — skills must be deep, not one-liners
export const MAX_LINES = 500; // spec guidance: keep SKILL.md focused, move detail to references/

/** Validate one skill record. Returns { errors, warnings }. */
export function validateSkill(s, root = ROOT) {
  const errors = [];
  const warnings = [];
  if (!s.hasFrontmatter) errors.push('missing YAML frontmatter (--- name/description ---)');
  if (!s.meta.name) errors.push('frontmatter: `name` is required');
  else {
    if (!NAME_RE.test(s.meta.name)) errors.push(`name "${s.meta.name}" must be lowercase letters, digits and single hyphens`);
    if (s.meta.name.length > 64) errors.push('name must be at most 64 characters');
    if (s.meta.name !== s.folder) errors.push(`name "${s.meta.name}" must match its folder "${s.folder}"`);
  }
  const d = s.meta.description || '';
  if (!d) errors.push('frontmatter: `description` is required');
  else {
    if (d.length > 1024) errors.push('description must be at most 1024 characters');
    if (d.length < 40) errors.push('description is too short (say what it does AND when to use it)');
    if (!/\buse (it )?when\b/i.test(d)) warnings.push('description should include "Use when …" so agents know when to load it');
  }
  if (!s.meta.metadata?.title) errors.push('metadata.title is required');
  if (!existsSync(join(root, 'skills', s.domain, 'domain.json'))) errors.push(`unknown domain "${s.domain}" (add skills/${s.domain}/domain.json)`);
  if (!/^#\s+\S/m.test(s.body)) errors.push('body needs an H1 title (# Title)');
  if (!/^##\s+When to use/im.test(s.body)) errors.push('body needs a "## When to use" section');
  if (s.body.length < MIN_BODY) errors.push(`body too short (${s.body.length} chars, minimum ${MIN_BODY}) — skills must be deep and actionable`);
  if (s.lines > MAX_LINES) warnings.push(`${s.lines} lines — consider moving detail into references/ (spec recommends < ${MAX_LINES})`);
  for (const sec of ['Workflow', 'Checklist', 'Anti-patterns']) {
    if (!new RegExp(`^##\\s+${sec}`, 'im').test(s.body)) warnings.push(`no "## ${sec}" section`);
  }
  if (s.tags.length < 3) warnings.push('add at least 3 metadata.tags for search');
  if (!s.topic) warnings.push('metadata.topic is missing');
  return { errors, warnings };
}

/** Validate the whole library (skills + packs). */
export function validateLibrary(root = ROOT) {
  const skills = loadSkills(root);
  const results = [];
  const seen = new Map();
  for (const s of skills) {
    const r = validateSkill(s, root);
    if (seen.has(s.name)) r.errors.push(`duplicate name — also used by ${seen.get(s.name)}`);
    seen.set(s.name, s.path);
    results.push({ path: s.path, name: s.name, ...r });
  }
  const names = new Set(skills.map((s) => s.name));
  for (const p of loadPacks(root)) {
    const errors = [];
    if (!NAME_RE.test(p.id)) errors.push('pack file name must be lowercase-hyphenated');
    if (!p.skills.length) errors.push('pack has no skills');
    for (const n of p.skills) if (!names.has(n)) errors.push(`unknown skill "${n}"`);
    results.push({ path: `packs/${p.id}.json`, name: p.id, errors, warnings: [] });
  }
  return { skills, results, errorCount: results.reduce((n, r) => n + r.errors.length, 0), warningCount: results.reduce((n, r) => n + r.warnings.length, 0) };
}

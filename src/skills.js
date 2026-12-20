import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from './frontmatter.js';

export const SKILLS_DIR = fileURLToPath(new URL('../skills/', import.meta.url));
const INDEX_PATH = fileURLToPath(new URL('../index.json', import.meta.url));

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    const st = statSync(p);
    if (st.isDirectory()) out.push(...walk(p));
    else if (name.endsWith('.md') && name.toLowerCase() !== 'readme.md') out.push(p);
  }
  return out;
}

/** Parse one skill file into a normalized record. */
export function parseSkillFile(path, dir = SKILLS_DIR) {
  const { meta, body } = parseFrontmatter(readFileSync(path, 'utf8'));
  const rel = relative(dir, path).split(sep).join('/');
  const slug = meta.slug || rel.replace(/\.md$/, '').split('/').pop();
  const domain = meta.domain || rel.split('/')[0] || 'general';
  return {
    slug,
    name: meta.name || slug,
    domain,
    description: meta.description || '',
    keywords: Array.isArray(meta.keywords) ? meta.keywords : [],
    models: Array.isArray(meta.models) && meta.models.length ? meta.models : ['all'],
    version: meta.version || '1.0.0',
    path: rel,
    body,
  };
}

/** Load every skill from the skills directory (full records, with bodies). */
export function loadSkills(dir = SKILLS_DIR) {
  if (!existsSync(dir)) return [];
  return walk(dir).map((p) => parseSkillFile(p, dir)).sort((a, b) => a.slug.localeCompare(b.slug));
}

/** The lightweight index (no bodies) — built to disk, loaded fast at runtime. */
export function buildIndexData(dir = SKILLS_DIR) {
  const skills = loadSkills(dir).map(({ body, ...rest }) => rest);
  const domains = {};
  for (const s of skills) domains[s.domain] = (domains[s.domain] || 0) + 1;
  // No timestamp: the index stays byte-reproducible so CI can verify it's committed.
  return { count: skills.length, domains, skills };
}

export function loadIndex() {
  try { return JSON.parse(readFileSync(INDEX_PATH, 'utf8')); }
  catch { return buildIndexData(); } // fall back to a live scan
}

export { INDEX_PATH };

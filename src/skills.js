// Load the library: skills/<domain>/<skill-name>/SKILL.md (+ optional extra files),
// domain metadata (skills/<domain>/domain.json), curated packs (packs/*.json)
// and the community registry (community/skills.json).
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter } from './frontmatter.js';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
const posix = (p) => p.split(sep).join('/');
const readJson = (p, fallback) => { try { return JSON.parse(readFileSync(p, 'utf8')); } catch { return fallback; } };
const titleCase = (s) => s.replace(/[-_]+/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
const csv = (v) => (Array.isArray(v) ? v : String(v || '').split(',')).map((s) => String(s).trim()).filter(Boolean);

function listFiles(dir, base = dir) {
  const out = [];
  for (const name of readdirSync(dir).sort()) {
    if (name.startsWith('.')) continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...listFiles(p, base));
    else out.push(posix(relative(base, p)));
  }
  return out;
}

/** Parse one skill folder into a normalized record. */
export function readSkill(dir, root = ROOT) {
  const file = join(dir, 'SKILL.md');
  const raw = readFileSync(file, 'utf8');
  const { meta, body, hasFrontmatter } = parseFrontmatter(raw);
  const md = meta.metadata && typeof meta.metadata === 'object' ? meta.metadata : {};
  const rel = posix(relative(root, dir));
  const parts = rel.split('/');
  const folder = parts[parts.length - 1];
  const domain = parts[parts.length - 2] || 'general';
  return {
    name: meta.name || folder,
    folder,
    title: md.title || (body.match(/^#\s+(.+)$/m)?.[1]?.trim()) || titleCase(meta.name || folder),
    description: meta.description || '',
    domain,
    topic: md.topic || '',
    tags: csv(md.tags),
    version: md.version || '1.0.0',
    author: md.author || '',
    license: meta.license || 'MIT',
    compatibility: meta.compatibility || '',
    path: rel,
    files: listFiles(dir),
    hasFrontmatter,
    meta,
    body,
    raw,
    lines: raw.split('\n').length,
  };
}

/** Every skill in the library (full records, with bodies). */
export function loadSkills(root = ROOT) {
  const base = join(root, 'skills');
  if (!existsSync(base)) return [];
  const out = [];
  for (const d of readdirSync(base).sort()) {
    const dDir = join(base, d);
    if (!statSync(dDir).isDirectory()) continue;
    for (const s of readdirSync(dDir).sort()) {
      const sDir = join(dDir, s);
      if (statSync(sDir).isDirectory() && existsSync(join(sDir, 'SKILL.md'))) out.push(readSkill(sDir, root));
    }
  }
  return out;
}

/** Domain metadata merged with skill counts. */
export function loadDomains(root = ROOT, skills = loadSkills(root)) {
  const base = join(root, 'skills');
  if (!existsSync(base)) return [];
  return readdirSync(base).sort()
    .filter((d) => statSync(join(base, d)).isDirectory())
    .map((id) => {
      const m = readJson(join(base, id, 'domain.json'), {});
      return { id, title: m.title || titleCase(id), icon: m.icon || '📁', description: m.description || '', color: m.color || '#a78bfa', count: skills.filter((s) => s.domain === id).length };
    });
}

/** Curated packs from packs/*.json. */
export function loadPacks(root = ROOT) {
  const dir = join(root, 'packs');
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.json')).sort().map((f) => {
    const p = readJson(join(dir, f), {});
    const id = f.replace(/\.json$/, '');
    return { id, title: p.title || titleCase(id), icon: p.icon || '📦', description: p.description || '', skills: p.skills || [] };
  });
}

/** Featured community skills (installed straight from their GitHub source). */
export function loadCommunity(root = ROOT) {
  return readJson(join(root, 'community', 'skills.json'), []);
}

/** Lightweight index (no bodies) for fast startup and the website. */
export function buildIndex(root = ROOT) {
  const skills = loadSkills(root);
  const domains = loadDomains(root, skills);
  return {
    count: skills.length,
    topics: new Set(skills.map((s) => s.topic || s.name)).size,
    domains,
    packs: loadPacks(root),
    skills: skills.map(({ body, raw, meta, hasFrontmatter, ...s }) => s),
  };
}

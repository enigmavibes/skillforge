// Resolve what to install (skill, domain, pack, GitHub, local folder) and
// install / remove it for any target tool.
import { existsSync, mkdirSync, readFileSync, writeFileSync, rmSync, readdirSync, statSync, copyFileSync } from 'node:fs';
import { join, resolve, dirname, isAbsolute } from 'node:path';
import { homedir } from 'node:os';
import { ROOT, readSkill } from './skills.js';
import { NAME_RE } from './validate.js';
import { TARGETS, DEFAULT_TARGET } from './targets.js';
import { parseGithubSpec, fetchGithubSkill } from './github.js';
import { createZip } from './zip.js';
import { search } from './search.js';

const expand = (p) => (p.startsWith('~') ? join(homedir(), p.slice(1)) : p);
const BEGIN = (n) => `<!-- skillforge:begin ${n} -->`;
const END = (n) => `<!-- skillforge:end ${n} -->`;

/** Turn user arguments into concrete skill records (each with an absolute `dir`). */
export async function resolveItems(items, lib, { onFetch } = {}) {
  const { skills, domains, packs } = lib;
  const byName = new Map(skills.map((s) => [s.name, s]));
  const out = new Map();
  const add = (s) => out.set(s.name, s.dir ? s : { ...s, dir: join(ROOT, s.path) });
  const missing = [];
  for (const raw of items) {
    const item = raw.trim();
    if (!item) continue;
    if (parseGithubSpec(item)) {
      onFetch?.(item);
      const dir = await fetchGithubSkill(item);
      if (!existsSync(join(dir, 'SKILL.md'))) throw new Error(`${item} has no SKILL.md`);
      const s = readSkill(dir, dirname(dirname(dir)));
      add({ ...s, dir, source: item });
      continue;
    }
    const local = isAbsolute(item) || item.startsWith('.') ? resolve(item) : null;
    if (local && existsSync(join(local, 'SKILL.md'))) {
      add({ ...readSkill(local, dirname(dirname(local))), dir: local, source: local });
      continue;
    }
    const [kind, id] = item.includes(':') ? item.split(/:(.*)/s) : [null, item];
    if ((kind === 'pack' || kind === 'p') && packs.find((p) => p.id === id)) {
      for (const n of packs.find((p) => p.id === id).skills) if (byName.has(n)) add(byName.get(n));
      continue;
    }
    if ((kind === 'domain' || kind === 'd') || (!kind && !byName.has(id) && domains.some((d) => d.id === id))) {
      const list = skills.filter((s) => s.domain === id);
      if (list.length) { list.forEach(add); continue; }
    }
    if (!kind && byName.has(id)) { add(byName.get(id)); continue; }
    missing.push({ item, suggestions: search(skills, id, { limit: 3 }).map((s) => s.name) });
  }
  return { skills: [...out.values()], missing };
}

/** Targets whose marker folders/files exist in `cwd`. */
export function detectTargets(cwd = process.cwd()) {
  return Object.entries(TARGETS)
    .filter(([, t]) => t.detect?.some((d) => existsSync(join(cwd, d))))
    .map(([id]) => id);
}

function baseDir(t, { global, cwd, dir }) {
  if (dir) return resolve(cwd, dir);
  if (global) {
    if (!t.global) throw new Error(`${t.name} has no global location — install per project instead`);
    return expand(t.global);
  }
  return resolve(cwd, t.project ?? '.');
}

function copyDir(src, dest) {
  mkdirSync(dest, { recursive: true });
  for (const name of readdirSync(src)) {
    if (name.startsWith('.')) continue;
    const a = join(src, name);
    const b = join(dest, name);
    if (statSync(a).isDirectory()) copyDir(a, b);
    else copyFileSync(a, b);
  }
}

const demote = (md) => md.replace(/^(#{1,5})(\s)/gm, '#$1$2');

function upsertBlock(file, name, content) {
  const prev = existsSync(file) ? readFileSync(file, 'utf8') : '';
  const block = `${BEGIN(name)}\n${content.trim()}\n${END(name)}`;
  const re = new RegExp(`${BEGIN(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}[\\s\\S]*?${END(name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`);
  const next = re.test(prev) ? prev.replace(re, block) : `${prev.replace(/\s*$/, '')}${prev.trim() ? '\n\n' : ''}${block}\n`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, next);
  return re.test(prev) ? 'updated' : 'added';
}

/** Install one skill for one target. Returns { path, action }. */
export function installSkill(skill, targetId, opts = {}) {
  const t = TARGETS[targetId];
  if (!t) throw new Error(`unknown target "${targetId}"`);
  if (!NAME_RE.test(skill.name)) throw new Error(`refusing to install skill with unsafe name "${skill.name}"`);
  const cwd = opts.cwd || process.cwd();
  const dry = opts.dryRun;
  if (t.kind === 'append') {
    const file = opts.dir ? resolve(cwd, opts.dir) : resolve(cwd, t.file);
    if (dry) return { path: file, action: 'would add' };
    const action = upsertBlock(file, skill.name, `## Skill: ${skill.title}\n\n> ${skill.description}\n\n${demote(skill.body.replace(/^#\s+.+\n+/, ''))}`);
    return { path: file, action };
  }
  const base = baseDir(t, { ...opts, cwd });
  if (t.kind === 'skills') {
    const dest = join(base, skill.name);
    const exists = existsSync(dest);
    if (exists && !opts.force && !dry) return { path: dest, action: 'exists' };
    if (dry) return { path: dest, action: exists ? 'would overwrite' : 'would add' };
    if (exists) rmSync(dest, { recursive: true, force: true });
    copyDir(skill.dir, dest);
    return { path: dest, action: exists ? 'updated' : 'added' };
  }
  if (t.kind === 'rules' || t.kind === 'files') {
    const dest = join(base, skill.name + (t.ext || '.md'));
    const exists = existsSync(dest);
    if (exists && !opts.force && !dry) return { path: dest, action: 'exists' };
    if (dry) return { path: dest, action: exists ? 'would overwrite' : 'would add' };
    mkdirSync(base, { recursive: true });
    writeFileSync(dest, t.kind === 'files' ? skill.raw : t.format(skill));
    return { path: dest, action: exists ? 'updated' : 'added' };
  }
  if (t.kind === 'zip') {
    const dest = join(base, `${skill.name}.zip`);
    if (dry) return { path: dest, action: 'would write' };
    mkdirSync(base, { recursive: true });
    writeFileSync(dest, zipSkills([skill]));
    return { path: dest, action: 'written' };
  }
  throw new Error(`unsupported target kind ${t.kind}`);
}

/** Remove one installed skill from a target. */
export function removeSkill(name, targetId, opts = {}) {
  const t = TARGETS[targetId];
  if (!t) throw new Error(`unknown target "${targetId}"`);
  if (!NAME_RE.test(name)) throw new Error(`invalid skill name "${name}"`);
  const cwd = opts.cwd || process.cwd();
  if (t.kind === 'append') {
    const file = opts.dir ? resolve(cwd, opts.dir) : resolve(cwd, t.file);
    if (!existsSync(file)) return { path: file, action: 'not installed' };
    const prev = readFileSync(file, 'utf8');
    const start = prev.indexOf(BEGIN(name));
    const stop = prev.indexOf(END(name));
    if (start < 0 || stop < 0) return { path: file, action: 'not installed' };
    const rest = (prev.slice(0, start) + prev.slice(stop + END(name).length)).replace(/\n{3,}/g, '\n\n').replace(/^\s+/, '');
    if (rest.trim()) writeFileSync(file, rest); else rmSync(file);
    return { path: file, action: 'removed' };
  }
  const base = baseDir(t, { ...opts, cwd });
  const dest = t.kind === 'skills' ? join(base, name) : join(base, name + (t.kind === 'zip' ? '.zip' : t.ext || '.md'));
  if (!existsSync(dest)) return { path: dest, action: 'not installed' };
  rmSync(dest, { recursive: true, force: true });
  return { path: dest, action: 'removed' };
}

/** Names installed for a target in the current project (or globally). */
export function listInstalled(targetId, opts = {}) {
  const t = TARGETS[targetId];
  const cwd = opts.cwd || process.cwd();
  if (!t) return [];
  if (t.kind === 'append') {
    const file = resolve(cwd, t.file);
    if (!existsSync(file)) return [];
    return [...readFileSync(file, 'utf8').matchAll(/<!-- skillforge:begin ([a-z0-9-]+) -->/g)].map((m) => m[1]);
  }
  let base;
  try { base = baseDir(t, { ...opts, cwd }); } catch { return []; }
  if (!existsSync(base)) return [];
  return readdirSync(base).filter((n) => (t.kind === 'skills' ? existsSync(join(base, n, 'SKILL.md')) : n.endsWith(t.kind === 'zip' ? '.zip' : t.ext || '.md'))).map((n) => n.replace(/\.(mdc?|zip)$/, ''));
}

/** A zip containing each skill as <name>/... (Claude.ai accepts one skill per zip). */
export function zipSkills(skills) {
  const files = [];
  for (const s of skills) {
    const list = s.files?.length ? s.files : ['SKILL.md'];
    for (const f of list) files.push({ path: `${s.name}/${f}`, data: f === 'SKILL.md' && !s.dir ? s.raw : readFileSync(join(s.dir, f)) });
  }
  return createZip(files);
}

export { DEFAULT_TARGET };

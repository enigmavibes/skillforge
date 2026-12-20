import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { parseFrontmatter, parseYaml, stringifyFrontmatter } from '../src/frontmatter.js';
import { loadSkills, loadDomains, loadPacks, loadCommunity, buildIndex } from '../src/skills.js';
import { validateLibrary, validateSkill, NAME_RE } from '../src/validate.js';
import { search } from '../src/search.js';
import { render, FORMATS } from '../src/render.js';
import { createZip, crc32 } from '../src/zip.js';
import { parseGithubSpec } from '../src/github.js';
import { TARGETS } from '../src/targets.js';
import { resolveItems, installSkill, removeSkill, listInstalled, detectTargets, zipSkills } from '../src/install.js';
import * as api from '../src/index.js';

const BIN = fileURLToPath(new URL('../bin/skillforge.js', import.meta.url));
const skills = loadSkills();
const domains = loadDomains(undefined, skills);
const packs = loadPacks();
const lib = { skills, domains, packs };
const tmp = () => mkdtempSync(join(tmpdir(), 'sf-test-'));

// ── frontmatter ──────────────────────────────────────────
test('yaml: nested metadata map, lists and quoted values', () => {
  const y = parseYaml('name: x\ndescription: "a: b"\nmetadata:\n  title: X Y\n  tags: a, b\nlist:\n  - one\n  - two\ninline: [p, q]');
  assert.equal(y.name, 'x');
  assert.equal(y.description, 'a: b');
  assert.deepEqual(y.metadata, { title: 'X Y', tags: 'a, b' });
  assert.deepEqual(y.list, ['one', 'two']);
  assert.deepEqual(y.inline, ['p', 'q']);
});
test('yaml: folded block scalar', () => {
  assert.equal(parseYaml('description: >\n  line one\n  line two\nname: z').description, 'line one line two');
});
test('frontmatter: round-trips and handles missing frontmatter', () => {
  const doc = stringifyFrontmatter({ name: 'a-b', description: 'Does: things', metadata: { title: 'A B' } }, '# A B\n\nBody');
  const { meta, body, hasFrontmatter } = parseFrontmatter(doc);
  assert.ok(hasFrontmatter);
  assert.equal(meta.description, 'Does: things');
  assert.equal(meta.metadata.title, 'A B');
  assert.equal(body, '# A B\n\nBody');
  assert.equal(parseFrontmatter('just text').hasFrontmatter, false);
});

// ── library quality ──────────────────────────────────────
test('library: 125+ skills across 15 domains', () => {
  assert.ok(skills.length >= 125, `${skills.length} skills`);
  assert.equal(domains.length, 15);
  assert.ok(domains.every((d) => d.count > 0), 'every domain has skills');
});
test('library: every skill and pack passes validation with no errors or warnings', () => {
  const { results, errorCount, warningCount } = validateLibrary();
  const bad = results.filter((r) => r.errors.length || r.warnings.length).map((r) => `${r.path}: ${[...r.errors, ...r.warnings].join('; ')}`);
  assert.equal(errorCount + warningCount, 0, bad.join('\n'));
});
test('library: names are spec-compliant, unique and match folders', () => {
  const names = skills.map((s) => s.name);
  assert.equal(new Set(names).size, names.length);
  for (const s of skills) { assert.match(s.name, NAME_RE); assert.equal(s.name, s.folder); }
});
test('library: skills are deep (>= 5000 chars) and describe when to use them', () => {
  for (const s of skills) {
    assert.ok(s.body.length >= 5000, `${s.name} is only ${s.body.length} chars`);
    assert.match(s.description, /use when/i, s.name);
  }
});
test('validator: catches a broken skill', () => {
  const s = { ...skills[0], hasFrontmatter: true, meta: { name: 'Bad Name', description: 'short' }, folder: 'other', body: 'tiny', lines: 3, tags: [], topic: '' };
  const { errors } = validateSkill(s);
  assert.ok(errors.length >= 4, errors.join('\n'));
});
test('packs and community: well-formed', () => {
  assert.ok(packs.length >= 10);
  const names = new Set(skills.map((s) => s.name));
  for (const p of packs) for (const n of p.skills) assert.ok(names.has(n), `${p.id} → ${n}`);
  const community = loadCommunity();
  assert.ok(community.length >= 20);
  for (const c of community) { assert.ok(c.repo && c.path && c.url && c.license, c.name); assert.ok(parseGithubSpec(`gh:${c.repo}/${c.path}`)); }
});
test('index: lightweight (no bodies) and complete', () => {
  const idx = buildIndex();
  assert.equal(idx.count, skills.length);
  assert.ok(idx.topics >= 100, `${idx.topics} topics`);
  assert.ok(idx.skills.every((s) => !('body' in s) && !('raw' in s)));
});

// ── search & render ─────────────────────────────────────
test('search: finds the obvious skill first', () => {
  assert.equal(search(skills, 'dockerfile')[0].name, 'dockerfile-best-practices');
  assert.equal(search(skills, 'rag retrieval')[0].name, 'rag-systems');
  assert.equal(search(skills, 'salary negotiation')[0].name, 'negotiation');
  assert.equal(search(skills, '').length, 0);
  assert.ok(search(skills, 'test', { domain: 'engineering' }).every((s) => s.domain === 'engineering'));
});
test('render: every format', () => {
  const two = skills.slice(0, 2);
  assert.ok(FORMATS.length >= 7);
  assert.match(render(two), /<skill name=/);
  assert.ok(render(two, { format: 'claude' }).system.includes(two[1].title));
  assert.equal(render(two, { format: 'openai' })[0].role, 'system');
  assert.ok(render(two, { format: 'gemini' }).systemInstruction.parts[0].text.length > 100);
  assert.ok(render(two, { format: 'raw' }).startsWith('---\nname:'));
  const json = render(two, { format: 'json' });
  assert.equal(json[0].name, two[0].name);
  assert.ok(!('raw' in json[0]));
});
test('api: skillsFor / getSkill / domains', () => {
  assert.ok(api.skillsFor('optimize my dockerfile', { format: 'claude', limit: 1 }).system.includes('Dockerfile'));
  assert.equal(api.getSkill('code-review').domain, 'engineering');
  assert.equal(Object.keys(api.domains()).length, 15);
});

// ── zip & github ─────────────────────────────────────────
test('zip: valid structure and CRC', () => {
  assert.equal(crc32(Buffer.from('hello')), 0x3610a686);
  const z = createZip([{ path: 'a/SKILL.md', data: 'hi' }, { path: 'a/ref.md', data: 'yo' }]);
  assert.equal(z.readUInt32LE(0), 0x04034b50);
  assert.equal(z.readUInt32LE(z.length - 22), 0x06054b50);
  assert.equal(z.readUInt16LE(z.length - 12), 2);
  const zz = zipSkills([skills[0]]);
  assert.ok(zz.includes(Buffer.from(`${skills[0].name}/SKILL.md`)));
});
test('github: spec parsing', () => {
  assert.deepEqual(parseGithubSpec('gh:anthropics/skills/skills/pdf'), { owner: 'anthropics', repo: 'skills', path: 'skills/pdf', ref: '' });
  assert.deepEqual(parseGithubSpec('gh:o/r/x/y@v2'), { owner: 'o', repo: 'r', path: 'x/y', ref: 'v2' });
  assert.deepEqual(parseGithubSpec('https://github.com/o/r/tree/main/skills/a'), { owner: 'o', repo: 'r', ref: 'main', path: 'skills/a' });
  assert.equal(parseGithubSpec('code-review'), null);
});

// ── install ──────────────────────────────────────────────
test('targets: every target is complete', () => {
  assert.ok(Object.keys(TARGETS).length >= 20);
  for (const [id, t] of Object.entries(TARGETS)) {
    assert.ok(t.name && t.kind, id);
    if (t.kind === 'skills') assert.ok(t.project && t.global, id);
    if (t.kind === 'append') assert.ok(t.file, id);
    if (t.kind === 'rules') assert.equal(typeof t.format, 'function', id);
  }
});
test('resolve: skills, domain:, pack:, bare domain and suggestions', async () => {
  let r = await resolveItems(['code-review', 'domain:money', 'pack:job-hunt'], lib);
  assert.ok(r.skills.some((s) => s.name === 'code-review'));
  assert.ok(r.skills.filter((s) => s.domain === 'money').length >= 4);
  assert.ok(r.skills.some((s) => s.name === 'resume'));
  r = await resolveItems(['security'], lib);
  assert.ok(r.skills.length >= 6 && r.skills.every((s) => s.domain === 'security'));
  r = await resolveItems(['dockerfle'], lib);
  assert.equal(r.skills.length, 0);
  assert.equal(r.missing[0].item, 'dockerfle');
});
test('install: native skills, rules, AGENTS.md, md and zip — then remove', async () => {
  const cwd = tmp();
  const { skills: [s] } = await resolveItems(['code-review'], lib);
  for (const id of ['claude', 'universal', 'copilot', 'cursor-rules', 'agents', 'md', 'zip']) {
    const r = installSkill(s, id, { cwd });
    assert.equal(r.action, id === 'zip' ? 'written' : 'added', id);
    assert.ok(existsSync(r.path), id);
  }
  assert.ok(existsSync(join(cwd, '.claude/skills/code-review/SKILL.md')));
  assert.ok(existsSync(join(cwd, '.agents/skills/code-review/SKILL.md')));
  assert.ok(existsSync(join(cwd, '.github/skills/code-review/SKILL.md')));
  assert.match(readFileSync(join(cwd, '.cursor/rules/code-review.mdc'), 'utf8'), /^---\ndescription: ".+"\nglobs:\nalwaysApply: false\n---/);
  assert.equal(installSkill(s, 'claude', { cwd }).action, 'exists');
  assert.equal(installSkill(s, 'claude', { cwd, force: true }).action, 'updated');
  // AGENTS.md block is idempotent and removable
  installSkill(s, 'agents', { cwd });
  assert.equal(readFileSync(join(cwd, 'AGENTS.md'), 'utf8').match(/skillforge:begin code-review/g).length, 1);
  assert.deepEqual(listInstalled('agents', { cwd }), ['code-review']);
  assert.deepEqual(listInstalled('claude', { cwd }), ['code-review']);
  assert.deepEqual(detectTargets(cwd).filter((x) => ['claude', 'universal', 'agents'].includes(x)).sort(), ['agents', 'claude', 'universal']);
  for (const id of ['claude', 'agents', 'cursor-rules', 'zip']) assert.equal(removeSkill('code-review', id, { cwd }).action, 'removed', id);
  assert.ok(!existsSync(join(cwd, 'AGENTS.md')), 'empty AGENTS.md is deleted');
  assert.equal(removeSkill('code-review', 'claude', { cwd }).action, 'not installed');
});
test('install: keeps existing AGENTS.md content', async () => {
  const cwd = tmp();
  writeFileSync(join(cwd, 'AGENTS.md'), '# My project\n\nUse pnpm.\n');
  const { skills: [s] } = await resolveItems(['git-workflow'], lib);
  installSkill(s, 'agents', { cwd });
  removeSkill('git-workflow', 'agents', { cwd });
  assert.equal(readFileSync(join(cwd, 'AGENTS.md'), 'utf8').trim(), '# My project\n\nUse pnpm.');
});
test('install: local folder and unsafe names', async () => {
  const dir = join(tmp(), 'my-skill');
  mkdirSync(dir);
  writeFileSync(join(dir, 'SKILL.md'), stringifyFrontmatter({ name: 'my-skill', description: 'Test skill. Use when testing.' }, '# My skill\n\nHello'));
  const r = await resolveItems([dir], lib);
  assert.equal(r.skills[0].name, 'my-skill');
  assert.throws(() => installSkill({ ...r.skills[0], name: '../evil' }, 'claude', { cwd: tmp() }), /unsafe/);
});

// ── CLI ──────────────────────────────────────────────────
const cli = (...args) => execFileSync(process.execPath, [BIN, ...args], { encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } });
test('cli: search --json, show --raw, add --dry-run, export', () => {
  assert.equal(JSON.parse(cli('search', 'kubernetes', '--json'))[0].name, 'kubernetes-deployments');
  assert.ok(cli('show', 'sql', '--raw').startsWith('---\nname: sql'));
  const cwd = tmp();
  const out = execFileSync(process.execPath, [BIN, 'add', 'pack:student', '--to', 'cursor', '--dry-run'], { cwd, encoding: 'utf8', env: { ...process.env, NO_COLOR: '1' } });
  assert.match(out, /would add/);
  assert.ok(!existsSync(join(cwd, '.cursor')));
  execFileSync(process.execPath, [BIN, 'export', 'domain:money', '-o', 'money.zip'], { cwd });
  assert.equal(readFileSync(join(cwd, 'money.zip')).readUInt32LE(0), 0x04034b50);
  assert.match(cli('--version').trim(), /^\d+\.\d+\.\d+$/);
});

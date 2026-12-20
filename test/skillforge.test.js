import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseFrontmatter, stringifyFrontmatter } from '../src/frontmatter.js';
import { loadSkills, buildIndexData } from '../src/skills.js';
import { search, scoreSkill } from '../src/search.js';
import { render, toText } from '../src/render.js';
import * as sf from '../src/index.js';

test('frontmatter: parses meta and body', () => {
  const { meta, body } = parseFrontmatter('---\nname: Test\nkeywords: a, b, c\n---\n\nHello world');
  assert.equal(meta.name, 'Test');
  assert.deepEqual(meta.keywords, ['a', 'b', 'c']);
  assert.equal(body, 'Hello world');
});

test('frontmatter: round-trips', () => {
  const out = stringifyFrontmatter({ name: 'X', keywords: ['a', 'b'] }, 'body text here, long enough');
  const { meta, body } = parseFrontmatter(out);
  assert.equal(meta.name, 'X');
  assert.deepEqual(meta.keywords, ['a', 'b']);
  assert.equal(body, 'body text here, long enough');
});

test('frontmatter: no frontmatter returns whole text as body', () => {
  const { meta, body } = parseFrontmatter('just a body');
  assert.deepEqual(meta, {});
  assert.equal(body, 'just a body');
});

const skills = loadSkills();

test('library: loads 100+ skills', () => {
  assert.ok(skills.length >= 100, `only ${skills.length} skills`);
});

test('library: every skill is well-formed', () => {
  for (const s of skills) {
    assert.ok(s.name && s.slug && s.domain, `malformed: ${s.path}`);
    assert.ok(s.keywords.length > 0, `no keywords: ${s.slug}`);
    assert.ok(s.body.length >= 40, `body too short: ${s.slug}`);
    assert.ok(Array.isArray(s.models) && s.models.length, `no models: ${s.slug}`);
  }
});

test('library: slugs are unique', () => {
  const slugs = skills.map((s) => s.slug);
  assert.equal(new Set(slugs).size, slugs.length);
});

test('library: covers at least 100 domains', () => {
  const domains = new Set(skills.map((s) => s.domain));
  assert.ok(domains.size >= 100, `only ${domains.size} domains`);
});

test('search: exact domain match ranks top', () => {
  const hits = search(skills, 'docker');
  assert.ok(hits.length > 0);
  assert.equal(hits[0].domain, 'devops');
});

test('search: scoring rewards name/keyword over description', () => {
  const skill = { name: 'Alpha', slug: 'alpha', domain: 'x', description: 'about beta things', keywords: ['gamma'] };
  assert.ok(scoreSkill(skill, ['alpha']) > scoreSkill(skill, ['beta']));
  assert.ok(scoreSkill(skill, ['gamma']) > scoreSkill(skill, ['beta']));
});

test('search: empty query returns nothing', () => {
  assert.equal(search(skills, '').length, 0);
});

test('search: domain filter restricts results', () => {
  const hits = search(skills, 'code', { domain: 'git' });
  assert.ok(hits.every((h) => h.domain === 'git'));
});

test('search: model filter keeps all/claude skills', () => {
  const hits = search(skills, 'prompt', { model: 'claude' });
  assert.ok(hits.every((h) => h.models.includes('all') || h.models.includes('claude')));
});

test('render: markdown is a string with the header', () => {
  const out = render(skills.slice(0, 2), { format: 'markdown' });
  assert.equal(typeof out, 'string');
  assert.match(out, /expert skills/);
});

test('render: claude format exposes a system string', () => {
  const out = render(skills.slice(0, 1), { format: 'claude' });
  assert.ok(typeof out.system === 'string' && out.system.length > 0);
});

test('render: openai format is a system message array', () => {
  const out = render(skills.slice(0, 1), { format: 'openai' });
  assert.equal(out[0].role, 'system');
  assert.ok(out[0].content.includes('Skill:'));
});

test('render: json format drops the body-less score and keeps records', () => {
  const [s] = skills;
  const out = render([{ ...s, score: 9 }], { format: 'json' });
  assert.equal(out[0].slug, s.slug);
  assert.equal(out[0].score, undefined);
});

test('render: toText includes each skill name', () => {
  const txt = toText(skills.slice(0, 3));
  for (const s of skills.slice(0, 3)) assert.ok(txt.includes(s.name));
});

test('index: buildIndexData matches the library', () => {
  const idx = buildIndexData();
  assert.equal(idx.count, skills.length);
  assert.equal(Object.keys(idx.domains).length, new Set(skills.map((s) => s.domain)).size);
  assert.ok(idx.skills.every((s) => !('body' in s)));
});

test('api: skillsFor returns a rendered payload', () => {
  const out = sf.skillsFor('optimize dockerfile', { format: 'claude', limit: 2 });
  assert.ok(out.system.includes('container') || out.system.includes('Docker'));
});

test('api: getSkill and domains work', () => {
  const s = sf.getSkill('dockerfile-best-practices');
  assert.equal(s.domain, 'devops');
  assert.ok(Object.keys(sf.domains()).length >= 100);
});

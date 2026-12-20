#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadSkills, buildIndexData, loadIndex, INDEX_PATH, SKILLS_DIR } from '../src/skills.js';
import { search } from '../src/search.js';
import { render } from '../src/render.js';
import { stringifyFrontmatter } from '../src/frontmatter.js';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const on = process.stdout.isTTY && !process.env.NO_COLOR;
const col = (c) => (s) => (on ? `\x1b[${c}m${s}\x1b[0m` : String(s));
const C = { b: col('1'), dim: col('2'), violet: col('38;5;141'), green: col('38;5;120'), cyan: col('38;5;51'), yellow: col('38;5;221'), gray: col('38;5;245'), red: col('38;5;203') };

const OPTIONS = {
  help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' },
  domain: { type: 'string', short: 'd' }, model: { type: 'string', short: 'm' },
  format: { type: 'string', short: 'f' }, limit: { type: 'string', short: 'n' }, json: { type: 'boolean' },
};

function help() {
  return `${C.violet(C.b('skillforge'))} ${C.gray('v' + pkg.version)} — a fast, model-agnostic library of AI skills

${C.b('USAGE')}  skillforge <command> [args] [options]

${C.b('COMMANDS')}
  ${C.cyan('search <query>')}     Find skills ranked by relevance
  ${C.cyan('show <slug>')}        Print a skill (frontmatter + body)
  ${C.cyan('use <query|slug…>')}  Render skills as context for a model (-f claude|openai|markdown|json)
  ${C.cyan('list')}               List all skills (filter with -d <domain>)
  ${C.cyan('domains')}            List domains with skill counts
  ${C.cyan('new <domain> <name>')} Scaffold a new skill file
  ${C.cyan('validate')}          Check every skill file for a valid format
  ${C.cyan('build')}             (Re)build index.json
  ${C.cyan('stats')}             Library statistics

${C.b('OPTIONS')}
  -d, --domain <d>   -m, --model <claude|openai|…>   -f, --format <fmt>
  -n, --limit <n>    --json    -h, --help    -v, --version

${C.dim('Examples')}
  skillforge search "optimize dockerfile"
  skillforge use "write a cold email" -f claude -n 3
  skillforge list -d devops
`;
}

function main() {
  let parsed;
  try { parsed = parseArgs({ options: OPTIONS, allowPositionals: true, strict: true }); }
  catch (e) { console.error(C.red('skillforge: ') + e.message); process.exitCode = 1; return; }
  const { values: o, positionals } = parsed;
  if (o.version) return void console.log(pkg.version);
  const [cmd, ...rest] = positionals;
  if (!cmd || o.help) return void console.log(help());

  const limit = o.limit ? +o.limit : undefined;

  if (cmd === 'build') {
    const data = buildIndexData();
    writeFileSync(INDEX_PATH, JSON.stringify(data, null, 2) + '\n');
    // Mirror into docs/ for the web catalog (GitHub Pages serves /docs as root).
    // The site needs bodies to render a skill and offer copy-to-model.
    const full = { ...data, skills: loadSkills() };
    try { writeFileSync(fileURLToPath(new URL('../docs/skills.json', import.meta.url)), JSON.stringify(full)); } catch {}
    console.log(`${C.green('✓')} index.json built — ${C.b(data.count)} skills across ${C.b(Object.keys(data.domains).length)} domains`);
    return;
  }

  if (cmd === 'domains') {
    const idx = loadIndex();
    const entries = Object.entries(idx.domains || {}).sort((a, b) => a[0].localeCompare(b[0]));
    console.log(`\n  ${C.b(entries.length + ' domains')} ${C.dim('· ' + (idx.count || 0) + ' skills')}\n`);
    for (const [d, n] of entries) console.log(`    ${C.cyan(d.padEnd(22))} ${C.gray(n)}`);
    console.log('');
    return;
  }

  if (cmd === 'stats') {
    const idx = loadIndex();
    const domains = Object.entries(idx.domains || {}).sort((a, b) => b[1] - a[1]);
    console.log(`\n  ${C.violet(C.b('skillforge'))} — ${C.b(idx.count)} skills · ${C.b(domains.length)} domains\n`);
    console.log('  ' + C.dim('top domains: ') + domains.slice(0, 8).map(([d, n]) => `${d} (${n})`).join(', '));
    console.log('');
    return;
  }

  if (cmd === 'validate') {
    const skills = loadSkills();
    const problems = [];
    const seen = new Set();
    for (const s of skills) {
      if (!s.name) problems.push(`${s.path}: missing name`);
      if (!s.description) problems.push(`${s.path}: missing description`);
      if (!s.keywords.length) problems.push(`${s.path}: no keywords`);
      if (s.body.length < 40) problems.push(`${s.path}: body too short`);
      if (seen.has(s.slug)) problems.push(`${s.path}: duplicate slug "${s.slug}"`);
      seen.add(s.slug);
    }
    if (!problems.length) console.log(`${C.green('✓')} all ${skills.length} skills valid`);
    else { problems.forEach((p) => console.error(`  ${C.red('✗')} ${p}`)); process.exitCode = 1; }
    return;
  }

  if (cmd === 'new') {
    const [domain, ...nameParts] = rest;
    const name = nameParts.join(' ');
    if (!domain || !name) { console.error('usage: skillforge new <domain> <name>'); process.exitCode = 1; return; }
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const dir = join(SKILLS_DIR, domain);
    mkdirSync(dir, { recursive: true });
    const file = join(dir, slug + '.md');
    const content = stringifyFrontmatter(
      { name, slug, domain, description: 'One-line description of what this skill helps with.', keywords: `${domain}, ${slug}`, models: 'all', version: '1.0.0' },
      '## When to use\nDescribe the situation.\n\n## How to do it well\n- Step or principle 1\n- Step or principle 2\n\n## Pitfalls\n- Common mistake to avoid'
    );
    writeFileSync(file, content);
    console.log(`${C.green('✓')} created ${C.b('skills/' + domain + '/' + slug + '.md')} — edit it, then run ${C.cyan('skillforge build')}`);
    return;
  }

  if (cmd === 'search') {
    const hits = search(loadSkills(), rest.join(' '), { domain: o.domain, model: o.model, limit: limit || 20 });
    if (o.json) return void console.log(JSON.stringify(hits.map(({ body, ...s }) => s), null, 2));
    if (!hits.length) { console.log(`  ${C.yellow('no skills matched')} "${rest.join(' ')}"`); return; }
    console.log('');
    for (const s of hits) console.log(`  ${C.cyan(s.slug.padEnd(26))} ${C.dim('[' + s.domain + ']')} ${s.description}`);
    console.log(`\n  ${C.dim(hits.length + ' results · use one with')} ${C.cyan('skillforge show <slug>')}\n`);
    return;
  }

  if (cmd === 'show') {
    const s = loadSkills().find((x) => x.slug === rest[0]);
    if (!s) { console.error(`${C.red('✗')} no skill "${rest[0]}"`); process.exitCode = 1; return; }
    if (o.json) return void console.log(JSON.stringify(s, null, 2));
    console.log(`\n${C.violet(C.b(s.name))} ${C.dim('· ' + s.domain + ' · v' + s.version)}`);
    console.log(C.gray(s.description));
    if (s.keywords.length) console.log(C.dim('keywords: ' + s.keywords.join(', ')));
    console.log('\n' + s.body + '\n');
    return;
  }

  if (cmd === 'use') {
    const skills = loadSkills();
    // exact slugs first, else treat args as a query
    const bySlug = rest.map((r) => skills.find((s) => s.slug === r)).filter(Boolean);
    const picked = bySlug.length ? bySlug : search(skills, rest.join(' '), { domain: o.domain, model: o.model, limit: limit || 3 });
    if (!picked.length) { console.error(`${C.red('✗')} nothing matched`); process.exitCode = 1; return; }
    const out = render(picked, { format: o.format || 'markdown' });
    console.log(typeof out === 'string' ? out : JSON.stringify(out, null, 2));
    return;
  }

  if (cmd === 'list') {
    const idx = loadIndex();
    let skills = idx.skills || [];
    if (o.domain) skills = skills.filter((s) => s.domain === o.domain);
    if (o.json) return void console.log(JSON.stringify(skills, null, 2));
    console.log('');
    let last = '';
    for (const s of skills.sort((a, b) => a.domain.localeCompare(b.domain) || a.slug.localeCompare(b.slug))) {
      if (s.domain !== last) { console.log(`  ${C.violet(C.b(s.domain))}`); last = s.domain; }
      console.log(`    ${C.cyan(s.slug.padEnd(26))} ${C.gray(s.description)}`);
    }
    console.log(`\n  ${C.dim((skills.length) + ' skills')}\n`);
    return;
  }

  console.error(`${C.red('✗')} unknown command "${cmd}". Run ${C.cyan('skillforge --help')}.`);
  process.exitCode = 1;
}

main();

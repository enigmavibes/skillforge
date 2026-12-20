#!/usr/bin/env node
import { parseArgs } from 'node:util';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { loadSkills, loadDomains, loadPacks, loadCommunity, buildIndex, ROOT } from '../src/skills.js';
import { search } from '../src/search.js';
import { render, FORMATS } from '../src/render.js';
import { resolveItems, installSkill, removeSkill, listInstalled, detectTargets, zipSkills, DEFAULT_TARGET } from '../src/install.js';
import { TARGETS } from '../src/targets.js';
import { validateLibrary, NAME_RE } from '../src/validate.js';

const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const color = process.stdout.isTTY && !process.env.NO_COLOR;
const paint = (c) => (s) => (color ? `\x1b[${c}m${s}\x1b[0m` : String(s));
const C = { b: paint('1'), dim: paint('2'), violet: paint('38;5;141'), pink: paint('38;5;213'), green: paint('38;5;120'), cyan: paint('38;5;87'), yellow: paint('38;5;221'), gray: paint('38;5;245'), red: paint('38;5;203') };
const ok = (m) => console.log(`${C.green('✓')} ${m}`);
const warn = (m) => console.log(`${C.yellow('!')} ${m}`);
const fail = (m) => { console.error(`${C.red('✗')} ${m}`); process.exitCode = 1; };

const OPTIONS = {
  help: { type: 'boolean', short: 'h' }, version: { type: 'boolean', short: 'v' },
  to: { type: 'string', short: 't' }, global: { type: 'boolean', short: 'g' }, dir: { type: 'string' },
  force: { type: 'boolean', short: 'f' }, 'dry-run': { type: 'boolean' }, yes: { type: 'boolean', short: 'y' },
  domain: { type: 'string', short: 'd' }, format: { type: 'string' }, limit: { type: 'string', short: 'n' },
  out: { type: 'string', short: 'o' }, json: { type: 'boolean' }, raw: { type: 'boolean' }, strict: { type: 'boolean' },
  title: { type: 'string' }, all: { type: 'boolean' },
};

const banner = () => `${C.violet(C.b('skillforge'))} ${C.gray('v' + pkg.version)} ${C.dim('— expert skills for every AI')}`;

function help() {
  const t = Object.keys(TARGETS).join(', ');
  return `${banner()}

${C.b('INSTALL SKILLS')}
  ${C.cyan('skillforge add <skill…>')}            install skills into your AI tool (auto-detected, default: claude)
  ${C.cyan('skillforge add domain:<id>')}         a whole domain        e.g. domain:security
  ${C.cyan('skillforge add pack:<id>')}           a curated pack        e.g. pack:fullstack-web
  ${C.cyan('skillforge add gh:owner/repo/path')}  any skill on GitHub (or a github.com/… URL)
  ${C.cyan('skillforge remove <skill…>')}         uninstall
  ${C.cyan('skillforge installed')}               list installed skills

    --to <tool[,tool]>   ${C.dim(t)}
    -g, --global         install for your user instead of this project
    --dir <path>         custom destination     --force   overwrite     --dry-run   preview

${C.b('DISCOVER')}
  ${C.cyan('skillforge search <query>')}          ranked search          (-d <domain>, -n <limit>, --json)
  ${C.cyan('skillforge show <skill>')}            read a skill           (--raw for the SKILL.md file)
  ${C.cyan('skillforge list')}                    all skills by domain   (-d <domain>)
  ${C.cyan('skillforge domains | packs | targets | community')}

${C.b('USE WITH ANY MODEL')}
  ${C.cyan('skillforge use <query|skill…>')}      print skills as context  (--format ${FORMATS.join('|')})
  ${C.cyan('skillforge export <items…> -o out')}  write .md / .zip / .json bundles (any items accepted by add)

${C.b('CONTRIBUTE')}
  ${C.cyan('skillforge new <domain> <name>')}     scaffold a new skill from the template
  ${C.cyan('skillforge validate')}                check every skill (--strict fails on warnings)
  ${C.cyan('skillforge build')}                   regenerate index.json

${C.dim('Docs & catalog: https://enigmavibes.github.io/skillforge/')}
`;
}

function library() {
  const skills = loadSkills();
  return { skills, domains: loadDomains(ROOT, skills), packs: loadPacks() };
}

function pickTargets(o) {
  if (o.to) {
    const ids = o.to.split(',').map((s) => s.trim()).filter(Boolean);
    const bad = ids.filter((id) => !TARGETS[id]);
    if (bad.length) throw new Error(`unknown target(s): ${bad.join(', ')} — run "skillforge targets"`);
    return { ids, detected: false };
  }
  const found = detectTargets();
  return found.length ? { ids: found, detected: true } : { ids: [DEFAULT_TARGET], detected: false };
}

async function resolveOrExplain(items, lib) {
  const { skills, missing } = await resolveItems(items, lib, { onFetch: (i) => console.log(C.dim(`  ↓ fetching ${i}`)) });
  for (const m of missing) fail(`no skill, domain or pack named "${m.item}"${m.suggestions.length ? ` — did you mean ${m.suggestions.map((s) => C.cyan(s)).join(', ')}?` : ''}`);
  return skills;
}

async function main() {
  let parsed;
  try { parsed = parseArgs({ options: OPTIONS, allowPositionals: true, strict: true }); }
  catch (e) { return fail(e.message.replace(/^.*?: /, '')); }
  const { values: o, positionals } = parsed;
  if (o.version) return console.log(pkg.version);
  const [cmd, ...rest] = positionals;
  if (!cmd || o.help || cmd === 'help') return console.log(help());
  const limit = o.limit ? Number(o.limit) : undefined;

  switch (cmd) {
    case 'add':
    case 'install':
    case 'i': {
      if (!rest.length) return fail('what should I install? e.g. skillforge add code-review');
      const lib = library();
      const { ids, detected } = pickTargets(o);
      const skills = await resolveOrExplain(rest, lib);
      if (!skills.length) return;
      if (detected) console.log(C.dim(`  detected: ${ids.map((i) => TARGETS[i].name).join(', ')} (use --to to choose)`));
      for (const id of ids) {
        console.log(`\n${C.b(TARGETS[id].name)}`);
        for (const s of skills) {
          const r = installSkill(s, id, { global: o.global, dir: o.dir, force: o.force, dryRun: o['dry-run'] });
          const tag = r.action === 'exists' ? C.yellow('exists ') : r.action.startsWith('would') ? C.cyan(r.action.padEnd(7)) : C.green(r.action.padEnd(7));
          console.log(`  ${tag} ${C.b(s.name)} ${C.dim('→ ' + r.path)}`);
        }
        if (TARGETS[id].note) console.log(C.dim(`  ${TARGETS[id].note}`));
      }
      const skipped = skills.length && !o.force && !o['dry-run'];
      console.log(`\n${C.green('✓')} ${skills.length} skill${skills.length > 1 ? 's' : ''} for ${ids.length} tool${ids.length > 1 ? 's' : ''}.${skipped ? C.dim(' Existing skills are kept — use --force to update them.') : ''}`);
      return;
    }

    case 'remove':
    case 'rm':
    case 'uninstall': {
      if (!rest.length) return fail('which skill? e.g. skillforge remove code-review');
      const { ids } = pickTargets(o);
      for (const id of ids) for (const n of rest) {
        const r = removeSkill(n, id, { global: o.global, dir: o.dir });
        console.log(`  ${r.action === 'removed' ? C.green('removed') : C.dim(r.action)} ${C.b(n)} ${C.dim('(' + TARGETS[id].name + ')')}`);
      }
      return;
    }

    case 'installed':
    case 'ls': {
      const ids = o.to ? pickTargets(o).ids : Object.keys(TARGETS);
      let total = 0;
      for (const id of ids) {
        const names = listInstalled(id, { global: o.global });
        if (!names.length) continue;
        total += names.length;
        console.log(`\n${C.b(TARGETS[id].name)} ${C.dim(`(${names.length})`)}`);
        for (const n of names) console.log(`  ${C.cyan(n)}`);
      }
      if (!total) console.log(C.dim(`no skills installed ${o.global ? 'globally' : 'in this project'} — try: skillforge add code-review`));
      return;
    }

    case 'search':
    case 's': {
      const q = rest.join(' ');
      if (!q) return fail('usage: skillforge search <query>');
      const hits = search(loadSkills(), q, { domain: o.domain, limit: limit || 12 });
      if (o.json) return console.log(JSON.stringify(render(hits, { format: 'json' }), null, 2));
      if (!hits.length) return warn(`nothing matched "${q}" — try "skillforge list"`);
      console.log('');
      for (const s of hits) console.log(`  ${C.cyan(s.name.padEnd(30))} ${C.dim(s.domain.padEnd(13))} ${s.title}`);
      console.log(`\n  ${C.dim('install:')} skillforge add ${hits[0].name}   ${C.dim('read:')} skillforge show ${hits[0].name}\n`);
      return;
    }

    case 'show':
    case 'cat': {
      const s = loadSkills().find((x) => x.name === rest[0]);
      if (!s) return fail(`no skill "${rest[0] || ''}" — try: skillforge search ${rest[0] || '<query>'}`);
      if (o.raw) return process.stdout.write(s.raw);
      if (o.json) return console.log(JSON.stringify(render([s], { format: 'json' })[0], null, 2));
      console.log(`\n${C.violet(C.b(s.title))}  ${C.dim(`${s.domain} · ${s.name} · v${s.version}`)}`);
      console.log(C.gray(s.description));
      console.log(C.dim(`tags: ${s.tags.join(', ')}`));
      console.log('\n' + s.body.replace(/^(#{1,3} .+)$/gm, (m) => C.pink(C.b(m))) + '\n');
      console.log(C.dim(`install: skillforge add ${s.name}`));
      return;
    }

    case 'list': {
      const lib = library();
      const skills = o.domain ? lib.skills.filter((s) => s.domain === o.domain) : lib.skills;
      if (o.json) return console.log(JSON.stringify(render(skills, { format: 'json' }), null, 2));
      for (const d of lib.domains.filter((d) => !o.domain || d.id === o.domain)) {
        const list = skills.filter((s) => s.domain === d.id);
        if (!list.length) continue;
        console.log(`\n${d.icon}  ${C.b(d.title)} ${C.dim(`${d.id} · ${list.length}`)}`);
        for (const s of list) console.log(`   ${C.cyan(s.name.padEnd(30))} ${C.gray(s.title)}`);
      }
      console.log(`\n${C.dim(`${skills.length} skills`)}\n`);
      return;
    }

    case 'domains': {
      const lib = library();
      if (o.json) return console.log(JSON.stringify(lib.domains, null, 2));
      console.log('');
      for (const d of lib.domains) console.log(`  ${d.icon}  ${C.cyan(d.id.padEnd(14))} ${String(d.count).padStart(3)}  ${C.gray(d.description)}`);
      console.log(`\n  ${C.dim('install a whole domain:')} skillforge add domain:<id>\n`);
      return;
    }

    case 'packs': {
      const packs = loadPacks();
      const p = rest[0] && packs.find((x) => x.id === rest[0]);
      if (o.json) return console.log(JSON.stringify(p || packs, null, 2));
      if (p) {
        console.log(`\n${p.icon}  ${C.b(p.title)}  ${C.dim(p.id)}\n${C.gray(p.description)}\n`);
        for (const n of p.skills) console.log(`   ${C.cyan(n)}`);
        console.log(`\n  ${C.dim('install:')} skillforge add pack:${p.id}\n`);
        return;
      }
      console.log('');
      for (const x of packs) console.log(`  ${x.icon}  ${C.cyan(x.id.padEnd(20))} ${String(x.skills.length).padStart(2)} skills  ${C.gray(x.description)}`);
      console.log(`\n  ${C.dim('install:')} skillforge add pack:<id>\n`);
      return;
    }

    case 'targets':
    case 'tools': {
      if (o.json) return console.log(JSON.stringify(TARGETS, (k, v) => (typeof v === 'function' ? undefined : v), 2));
      const found = new Set(detectTargets());
      console.log('');
      for (const [id, t] of Object.entries(TARGETS)) {
        const where = t.kind === 'append' ? t.file : `${t.project}${t.global ? C.dim('  (global: ' + t.global + ')') : ''}`;
        console.log(`  ${found.has(id) ? C.green('●') : C.dim('○')} ${C.cyan(id.padEnd(13))} ${t.name.padEnd(24)} ${C.dim(t.kind.padEnd(7))} ${where}`);
      }
      console.log(`\n  ${C.green('●')} ${C.dim('detected in this folder ·')} skillforge add <skill> --to <id>\n`);
      return;
    }

    case 'community': {
      const list = loadCommunity();
      if (o.json) return console.log(JSON.stringify(list, null, 2));
      if (!list.length) return warn('no community skills listed yet');
      console.log('');
      for (const c of list) console.log(`  ${C.cyan(c.name.padEnd(28))} ${C.dim((c.repo + '').padEnd(28))} ${c.description}`);
      console.log(`\n  ${C.dim('install:')} skillforge add gh:<repo>/<path>   ${C.dim('(see the website for exact commands)')}\n`);
      return;
    }

    case 'use': {
      const lib = library();
      const byName = rest.map((r) => lib.skills.find((s) => s.name === r)).filter(Boolean);
      const picked = byName.length === rest.length && byName.length
        ? byName
        : search(lib.skills, rest.join(' '), { domain: o.domain, limit: limit || 2 });
      if (!picked.length) return fail('nothing matched');
      const out = render(picked, { format: o.format || 'markdown' });
      return console.log(typeof out === 'string' ? out : JSON.stringify(out, null, 2));
    }

    case 'export': {
      if (!rest.length) return fail('usage: skillforge export <items…> -o bundle.zip|bundle.md|bundle.json');
      const skills = await resolveOrExplain(rest, library());
      if (!skills.length) return;
      const out = o.out || (skills.length === 1 ? `${skills[0].name}.zip` : 'skills.zip');
      const fmt = o.format || (out.endsWith('.zip') ? 'zip' : out.endsWith('.json') ? 'json' : 'raw');
      const data = fmt === 'zip' ? zipSkills(skills) : (() => { const r = render(skills, { format: fmt }); return typeof r === 'string' ? r : JSON.stringify(r, null, 2); })();
      writeFileSync(resolve(out), data);
      return ok(`${skills.length} skill${skills.length > 1 ? 's' : ''} → ${C.b(out)}`);
    }

    case 'new': {
      const [domain, ...nameParts] = rest;
      const name = nameParts.join('-').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      if (!domain || !name) return fail('usage: skillforge new <domain> <skill-name>');
      if (!NAME_RE.test(name)) return fail(`invalid name "${name}"`);
      const domainDir = join(ROOT, 'skills', domain);
      if (!existsSync(join(domainDir, 'domain.json'))) warn(`new domain "${domain}" — add skills/${domain}/domain.json (title, icon, description)`);
      const dir = join(domainDir, name);
      if (existsSync(dir)) return fail(`skills/${domain}/${name} already exists`);
      const title = o.title || name.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
      const tpl = readFileSync(join(ROOT, 'templates', 'SKILL.md'), 'utf8')
        .replace(/your-skill-name/g, name).replace(/Your Skill Title/g, title).replace(/main-topic/, name.split('-')[0]);
      mkdirSync(dir, { recursive: true });
      writeFileSync(join(dir, 'SKILL.md'), tpl);
      ok(`created ${C.b(`skills/${domain}/${name}/SKILL.md`)} — fill it in, then run ${C.cyan('npm run check')}`);
      return;
    }

    case 'validate':
    case 'check': {
      const { results, errorCount, warningCount } = validateLibrary();
      const filter = rest[0];
      for (const r of results) {
        if (filter && !r.path.includes(filter)) continue;
        if (!r.errors.length && !r.warnings.length) continue;
        console.log(`\n${r.errors.length ? C.red('✗') : C.yellow('!')} ${r.path}`);
        r.errors.forEach((e) => console.log(`   ${C.red('error')}   ${e}`));
        r.warnings.forEach((w) => console.log(`   ${C.yellow('warning')} ${w}`));
      }
      const n = results.length;
      console.log(`\n${errorCount ? C.red('✗') : C.green('✓')} ${n} checked · ${errorCount} error(s) · ${warningCount} warning(s)`);
      if (errorCount || (o.strict && warningCount)) process.exitCode = 1;
      return;
    }

    case 'build': {
      const idx = buildIndex();
      const out = resolve(o.out || join(ROOT, 'index.json'));
      writeFileSync(out, JSON.stringify(idx, null, 2) + '\n');
      return ok(`index → ${out} (${idx.count} skills · ${idx.domains.length} domains · ${idx.packs.length} packs)`);
    }

    case 'stats': {
      const idx = buildIndex();
      console.log(`\n${banner()}\n\n  ${C.b(idx.count)} skills · ${C.b(idx.domains.length)} domains · ${C.b(idx.topics)} topics · ${C.b(idx.packs.length)} packs · ${C.b(Object.keys(TARGETS).length)} tools\n`);
      return;
    }

    default: {
      // `skillforge <skill>` → show it, for convenience
      const lib = library();
      if (lib.skills.some((s) => s.name === cmd)) { process.argv.splice(2, 0, 'show'); return main(); }
      return fail(`unknown command "${cmd}" — run ${C.cyan('skillforge --help')}`);
    }
  }
}

main().catch((e) => fail(e.message));

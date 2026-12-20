#!/usr/bin/env node
// Regenerate the data-driven tables in README.md (between the AUTO markers).
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadSkills, loadDomains, loadPacks } from '../src/skills.js';
import { TARGETS } from '../src/targets.js';

const SITE = 'https://enigmavibes.github.io/skillforge/';
const skills = loadSkills();
const domains = loadDomains(ROOT, skills);
const packs = loadPacks();
const tick = (s) => '`' + s + '`';

const blocks = {
  stats: `**${skills.length} deep, open-source [Agent Skills](https://agentskills.io) across ${domains.length} domains.**`,
  domains: ['| Domain | Skills | Examples |', '| --- | ---: | --- |',
    ...domains.map((d) => {
      const list = skills.filter((s) => s.domain === d.id);
      return `| ${d.icon} [${d.title}](${SITE}#/domains/${d.id}) | ${d.count} | ${list.slice(0, 4).map((s) => tick(s.name)).join(', ')}${list.length > 4 ? ', …' : ''} |`;
    })].join('\n'),
  packs: ['| Pack | Install | Skills |', '| --- | --- | ---: |',
    ...packs.map((p) => `| ${p.icon} [${p.title}](${SITE}#/packs/${p.id}) | ${tick('pack:' + p.id)} | ${p.skills.length} |`)].join('\n'),
  native: ['| Tool | Flag | Project | Global (`-g`) |', '| --- | --- | --- | --- |',
    ...Object.entries(TARGETS).filter(([, t]) => t.kind === 'skills').map(([id, t]) => `| ${t.name} | ${tick('--to ' + id)} | ${tick(t.project + '/')} | ${tick(t.global + '/')} |`)].join('\n'),
  other: ['| Target | Flag | Location | Kind |', '| --- | --- | --- | --- |',
    ...Object.entries(TARGETS).filter(([, t]) => t.kind !== 'skills').map(([id, t]) => `| ${t.name} | ${tick('--to ' + id)} | ${tick(t.kind === 'append' ? t.file : t.project + '/')} | ${t.kind} |`)].join('\n'),
};

const file = join(ROOT, 'README.md');
let md = readFileSync(file, 'utf8');
for (const [k, v] of Object.entries(blocks)) {
  const re = new RegExp(`(<!-- AUTO:${k} -->)[\\s\\S]*?(<!-- /AUTO:${k} -->)`);
  if (!re.test(md)) throw new Error(`README is missing the AUTO:${k} markers`);
  md = md.replace(re, `$1\n${v}\n$2`);
}
md = md.replace(/badge\/skills-\d+-/, `badge/skills-${skills.length}-`).replace(/badge\/AI%20tools-\d+-/, `badge/AI%20tools-${Object.keys(TARGETS).length}-`);
writeFileSync(file, md);
console.log(`README updated (${skills.length} skills, ${domains.length} domains, ${packs.length} packs)`);

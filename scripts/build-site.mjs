#!/usr/bin/env node
// Build the website into _site/ : static SPA + data + raw skill files.
import { mkdirSync, rmSync, cpSync, writeFileSync, existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, loadSkills, loadDomains, loadPacks, loadCommunity } from '../src/skills.js';
import { TARGETS, CHAT_APPS } from '../src/targets.js';

const OUT = join(ROOT, process.argv[2] || '_site');
const pkg = JSON.parse((await import('node:fs')).readFileSync(join(ROOT, 'package.json'), 'utf8'));

// Brand colors for logos (Simple Icons) and monogram fallbacks.
const COLORS = {
  claude: '#D97757', anthropic: '#F0EEE6', openai: '#FFFFFF', githubcopilot: '#FFFFFF', googlegemini: '#8E75B2',
  cursor: '#FFFFFF', windsurf: '#58E5BB', cline: '#FFFFFF', zedindustries: '#4C8DFF', jetbrains: '#FFFFFF',
  mistralai: '#FA520F', ollama: '#FFFFFF', perplexity: '#1FB8CD', deepseek: '#4D6BFE', x: '#FFFFFF',
  markdown: '#FFFFFF', opencode: '#FFFFFF', amp: '#F34E3F', roo: '#7DD3FC', kiro: '#9F7AEA', continue: '#E5E7EB',
  aider: '#14B8A6', agents: '#A78BFA', zip: '#FBBF24', microsoftcopilot: '#38BDF8', google: '#8AB4F8', goose: '#F5F5F4',
};
const ICON_DIR = join(ROOT, 'site', 'assets', 'ai');
const icons = new Set(existsSync(ICON_DIR) ? readdirSync(ICON_DIR).map((f) => f.replace(/\.svg$/, '')) : []);
const iconOf = (id, label) => ({ icon: icons.has(id) ? `assets/ai/${id}.svg` : null, color: COLORS[id] || '#A78BFA', mono: label.replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase() });

// empty the folder (not remove it — a dev server may be serving it)
if (existsSync(OUT)) for (const f of readdirSync(OUT)) rmSync(join(OUT, f), { recursive: true, force: true });
mkdirSync(join(OUT, 'data'), { recursive: true });
cpSync(join(ROOT, 'site'), OUT, { recursive: true });
cpSync(join(ROOT, 'assets', 'logo.svg'), join(OUT, 'assets', 'logo.svg'));
cpSync(join(ROOT, 'assets', 'logo-mark.svg'), join(OUT, 'assets', 'logo-mark.svg'));
cpSync(join(ROOT, 'assets', 'logo.svg'), join(OUT, 'favicon.svg'));
if (existsSync(join(ROOT, 'assets', 'og.png'))) cpSync(join(ROOT, 'assets', 'og.png'), join(OUT, 'og.png'));

const skills = loadSkills();
for (const s of skills) cpSync(join(ROOT, s.path), join(OUT, 'raw', s.path.replace(/^skills\//, '')), { recursive: true });
cpSync(join(ROOT, 'templates', 'SKILL.md'), join(OUT, 'raw', 'TEMPLATE.md'));

const tools = Object.entries(TARGETS).map(([id, t]) => ({
  id, name: t.name, vendor: t.vendor, kind: t.kind, project: t.project || null, global: t.global || null, file: t.file || null, note: t.note || '',
  ...iconOf(t.icon, t.name),
}));
const chats = Object.entries(CHAT_APPS).map(([id, c]) => ({ id, name: c.name, how: c.how, ...iconOf(c.icon, c.name) }));

const data = {
  version: pkg.version,
  generated: new Date().toISOString().slice(0, 10),
  repo: 'enigmavibes/skillforge',
  npm: pkg.name,
  domains: loadDomains(ROOT, skills),
  packs: loadPacks(),
  skills: skills.map((s) => ({ name: s.name, title: s.title, description: s.description, domain: s.domain, topic: s.topic, tags: s.tags, version: s.version, author: s.author, license: s.license, path: s.path, files: s.files, lines: s.lines })),
  community: loadCommunity(),
  tools,
  chats,
};
writeFileSync(join(OUT, 'data', 'library.json'), JSON.stringify(data));
writeFileSync(join(OUT, '.nojekyll'), '');
console.log(`site → ${OUT} (${skills.length} skills, ${data.domains.length} domains, ${data.packs.length} packs, ${tools.length} tools, ${chats.length} chat apps)`);

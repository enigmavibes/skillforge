// Authoring helper: writes skills/<domain>/<slug>.md from the SKILLS array.
// Run: node scripts/gen.mjs   (then: node bin/skillforge.js build)
import { mkdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SKILLS } from './skills-data.mjs';
import { SKILLS2 } from './skills-data2.mjs';
import { SKILLS3 } from './skills-data3.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'skills');
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

let n = 0;
for (const s of [...SKILLS, ...SKILLS2, ...SKILLS3]) {
  const slug = s.slug || slugify(s.name);
  const dir = join(ROOT, s.domain);
  mkdirSync(dir, { recursive: true });
  const fm = [
    '---',
    `name: ${s.name}`,
    `slug: ${slug}`,
    `domain: ${s.domain}`,
    `description: ${s.description}`,
    `keywords: ${s.keywords.join(', ')}`,
    `models: ${s.models || 'all'}`,
    'version: 1.0.0',
    '---',
    '',
    s.body.trim(),
    '',
  ].join('\n');
  writeFileSync(join(dir, slug + '.md'), fm);
  n++;
}
console.log(`wrote ${n} skills`);

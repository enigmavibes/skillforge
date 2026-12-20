// Public API for @enigmavibes/skillforge
import { loadSkills, loadDomains, loadPacks, loadCommunity, buildIndex, readSkill, ROOT } from './skills.js';
import { search as rank } from './search.js';
import { render, toPrompt, FORMATS } from './render.js';
import { resolveItems, installSkill, removeSkill, listInstalled, detectTargets, zipSkills } from './install.js';
import { TARGETS, CHAT_APPS } from './targets.js';
import { validateLibrary, validateSkill } from './validate.js';
import { parseFrontmatter, stringifyFrontmatter } from './frontmatter.js';
import { createZip } from './zip.js';

export {
  loadSkills, loadDomains, loadPacks, loadCommunity, buildIndex, readSkill, ROOT,
  render, toPrompt, FORMATS,
  resolveItems, installSkill, removeSkill, listInstalled, detectTargets, zipSkills, createZip,
  TARGETS, CHAT_APPS, validateLibrary, validateSkill, parseFrontmatter, stringifyFrontmatter,
};

let cache;
const all = () => (cache ||= loadSkills());

/** Ranked search over the bundled library. */
export const search = (query, opts) => rank(all(), query, opts);

/** One skill (with body) by name. */
export const getSkill = (name) => all().find((s) => s.name === name) || null;

/** { domainId: count } */
export function domains() {
  const d = {};
  for (const s of all()) d[s.domain] = (d[s.domain] || 0) + 1;
  return d;
}

/**
 * Pick the best skills for a task and render them for a model, in one call.
 *   skillsFor('review my Dockerfile', { format: 'claude', limit: 2 })
 */
export function skillsFor(query, { format = 'markdown', limit = 3, domain } = {}) {
  return render(rank(all(), query, { limit, domain }), { format });
}

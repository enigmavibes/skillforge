// Public API for @enigmavibes/skillforge
import { loadSkills, loadIndex, parseSkillFile, buildIndexData, SKILLS_DIR } from './skills.js';
import { search as searchSkills } from './search.js';
import { render } from './render.js';

export { loadSkills, loadIndex, buildIndexData, render, SKILLS_DIR, parseSkillFile };

let _all = null;
function all() { return (_all ||= loadSkills()); }

/** Search the library (loads full skills once, caches). */
export function search(query, opts = {}) {
  return searchSkills(all(), query, opts);
}

/** Get one skill (with body) by slug. */
export function getSkill(slug) {
  return all().find((s) => s.slug === slug) || null;
}

/** List domains with counts. */
export function domains() {
  const d = {};
  for (const s of all()) d[s.domain] = (d[s.domain] || 0) + 1;
  return d;
}

/**
 * One-call helper: pick the best skills for a task and render them for a model.
 *   skillsFor('optimize my dockerfile', { format: 'claude', limit: 3 })
 */
export function skillsFor(query, { format = 'markdown', limit = 3, domain, model } = {}) {
  const hits = searchSkills(all(), query, { limit, domain, model });
  return render(hits, { format });
}

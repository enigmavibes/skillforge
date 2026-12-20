// Fast, dependency-free ranked search over skill records.
export const tokenize = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9+#.]+/g) || [];

const STOP = new Set(['a', 'an', 'the', 'to', 'for', 'of', 'and', 'or', 'in', 'on', 'my', 'how', 'i', 'with', 'is', 'it', 'do', 'me', 'write', 'make']);

export function scoreSkill(skill, queryTokens) {
  const q = queryTokens.filter((t) => !STOP.has(t));
  if (!q.length) return 0;
  const name = skill.name.toLowerCase();
  const title = (skill.title || '').toLowerCase();
  const topic = (skill.topic || '').toLowerCase();
  const domain = (skill.domain || '').toLowerCase();
  const desc = (skill.description || '').toLowerCase();
  const tags = (skill.tags || []).map((t) => t.toLowerCase());
  const nameParts = name.split('-');
  let score = 0;
  let matched = 0;
  for (const t of q) {
    let s = 0;
    if (name === t || topic === t) s += 14;
    if (tags.includes(t)) s += 9;
    if (nameParts.includes(t)) s += 8;
    if (title.split(/\W+/).includes(t)) s += 6;
    if (domain === t || domain.split('-').includes(t)) s += 5;
    if (t.length > 2 && (name.includes(t) || title.includes(t))) s += 3;
    if (t.length > 2 && tags.some((g) => g.includes(t))) s += 2;
    if (t.length > 2 && desc.includes(t)) s += 2;
    if (s) matched++;
    score += s;
  }
  // reward skills matching more of the query terms
  return score * (matched / q.length);
}

/** Rank skills for a free-text query; optional domain filter. */
export function search(skills, query, { domain, limit = 20 } = {}) {
  const q = tokenize(query);
  let pool = skills;
  if (domain) pool = pool.filter((s) => s.domain === domain);
  const ranked = pool
    .map((s) => ({ s, score: scoreSkill(s, q) }))
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score || a.s.name.localeCompare(b.s.name))
    .map((x) => ({ ...x.s, score: Math.round(x.score * 10) / 10 }));
  return limit ? ranked.slice(0, limit) : ranked;
}

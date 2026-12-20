// Fast, dependency-free ranking search over the skill index.
const tokenize = (s) => String(s || '').toLowerCase().match(/[a-z0-9+#.]+/g) || [];

export function scoreSkill(skill, queryTokens) {
  if (!queryTokens.length) return 0;
  const name = (skill.name || '').toLowerCase();
  const domain = (skill.domain || '').toLowerCase();
  const desc = (skill.description || '').toLowerCase();
  const kw = (skill.keywords || []).map((k) => k.toLowerCase());
  const slug = (skill.slug || '').toLowerCase();
  let score = 0;
  for (const t of queryTokens) {
    if (slug === t || name === t) score += 12;
    if (domain === t) score += 10;
    if (kw.includes(t)) score += 8;
    if (name.includes(t)) score += 5;
    if (slug.includes(t)) score += 4;
    if (domain.includes(t)) score += 3;
    if (desc.includes(t)) score += 2;
    if (kw.some((k) => k.includes(t))) score += 2;
  }
  return score;
}

/**
 * Rank skills against a free-text query. Returns [{...skill, score}] sorted.
 * Optionally filter by domain or model.
 */
export function search(skills, query, { domain, model, limit = 20 } = {}) {
  const q = tokenize(query);
  let pool = skills;
  if (domain) pool = pool.filter((s) => s.domain === domain);
  if (model) pool = pool.filter((s) => s.models?.includes('all') || s.models?.includes(model));
  const ranked = pool
    .map((s) => ({ ...s, score: scoreSkill(s, q) }))
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return limit ? ranked.slice(0, limit) : ranked;
}

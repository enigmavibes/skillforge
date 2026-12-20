// Minimal, dependency-free frontmatter parser for skill files.
// Supports `key: value`, `key: [a, b]` and `key: a, b` (comma lists).

export function parseFrontmatter(text) {
  const m = text.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return { meta: {}, body: text.trim() };
  const meta = {};
  for (const line of m[1].split(/\r?\n/)) {
    const mm = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/);
    if (!mm) continue;
    const key = mm[1].trim();
    let val = mm[2].trim();
    if (/^\[.*\]$/.test(val)) {
      meta[key] = val.slice(1, -1).split(',').map((s) => s.trim().replace(/^["']|["']$/g, '')).filter(Boolean);
    } else if (key === 'keywords' || key === 'models' || key === 'tags') {
      meta[key] = val ? val.split(',').map((s) => s.trim()).filter(Boolean) : [];
    } else {
      meta[key] = val.replace(/^["']|["']$/g, '');
    }
  }
  return { meta, body: m[2].trim() };
}

export function stringifyFrontmatter(meta, body) {
  const lines = ['---'];
  for (const [k, v] of Object.entries(meta)) {
    lines.push(`${k}: ${Array.isArray(v) ? v.join(', ') : v}`);
  }
  lines.push('---', '', body.trim(), '');
  return lines.join('\n');
}

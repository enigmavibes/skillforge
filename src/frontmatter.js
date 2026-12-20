// Dependency-free parser for the YAML subset used by SKILL.md frontmatter
// (Agent Skills open standard: https://agentskills.io).
// Supports: `key: value`, quoted strings, `key: [a, b]`, block lists (`- a`),
// one level of nested maps (e.g. `metadata:`), and block scalars (`>` / `|`).

const unquote = (v) => {
  const s = v.trim();
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    const inner = s.slice(1, -1);
    return s[0] === '"' ? inner.replace(/\\"/g, '"').replace(/\\n/g, '\n') : inner.replace(/''/g, "'");
  }
  return s;
};

const scalar = (v) => {
  const s = v.trim();
  if (/^\[.*\]$/.test(s)) return s.slice(1, -1).split(',').map((x) => unquote(x)).filter(Boolean);
  return unquote(s);
};

const indentOf = (line) => line.match(/^ */)[0].length;

/** Parse a YAML-subset block into an object. */
export function parseYaml(src) {
  const lines = src.replace(/\r\n?/g, '\n').split('\n');
  const root = {};
  let i = 0;

  function parseMap(target, baseIndent) {
    while (i < lines.length) {
      const line = lines[i];
      if (!line.trim() || line.trim().startsWith('#')) { i++; continue; }
      const ind = indentOf(line);
      if (ind < baseIndent) return;
      const m = line.slice(ind).match(/^([A-Za-z0-9_.-]+):(?:\s+(.*))?$/);
      if (!m) { i++; continue; }
      const key = m[1];
      const rest = (m[2] ?? '').trim();
      i++;
      if (rest === '>' || rest === '|' || rest === '>-' || rest === '|-') {
        const buf = [];
        let blockIndent = null;
        while (i < lines.length) {
          const l = lines[i];
          if (l.trim() && indentOf(l) <= ind) break;
          if (blockIndent === null && l.trim()) blockIndent = indentOf(l);
          buf.push(l.slice(blockIndent ?? 0));
          i++;
        }
        target[key] = rest.startsWith('>')
          ? buf.join('\n').replace(/\n(?!\n)/g, ' ').replace(/\s+$/, '').trim()
          : buf.join('\n').replace(/\s+$/, '');
      } else if (rest === '') {
        // nested map or block list
        const next = lines.slice(i).find((l) => l.trim());
        if (next && next.trim().startsWith('- ')) {
          const arr = [];
          while (i < lines.length) {
            const l = lines[i];
            if (!l.trim()) { i++; continue; }
            if (indentOf(l) <= ind && !l.trim().startsWith('- ')) break;
            if (!l.trim().startsWith('- ')) break;
            arr.push(scalar(l.trim().slice(2)));
            i++;
          }
          target[key] = arr;
        } else if (next && indentOf(next) > ind) {
          const obj = {};
          parseMap(obj, indentOf(next));
          target[key] = obj;
        } else {
          target[key] = '';
        }
      } else {
        target[key] = scalar(rest);
      }
    }
  }

  parseMap(root, 0);
  return root;
}

/** Split a markdown document into { meta, body, hasFrontmatter }. */
export function parseFrontmatter(text) {
  const t = text.replace(/^\uFEFF/, '');
  const m = t.match(/^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)([\s\S]*)$/);
  if (!m) return { meta: {}, body: t.trim(), hasFrontmatter: false };
  return { meta: parseYaml(m[1]), body: m[2].trim(), hasFrontmatter: true };
}

const needsQuote = (s) => /^[\s>|&*!%@`#{}\[\],?-]|: |#|^\s|\s$|^(true|false|null|yes|no)$/i.test(s) || s === '';

function yamlValue(v) {
  if (Array.isArray(v)) return `[${v.join(', ')}]`;
  const s = String(v);
  return needsQuote(s) ? JSON.stringify(s) : s;
}

/** Serialize { meta, body } back to a SKILL.md string. */
export function stringifyFrontmatter(meta, body) {
  const out = ['---'];
  for (const [k, v] of Object.entries(meta)) {
    if (v && typeof v === 'object' && !Array.isArray(v)) {
      out.push(`${k}:`);
      for (const [k2, v2] of Object.entries(v)) out.push(`  ${k2}: ${yamlValue(v2)}`);
    } else {
      out.push(`${k}: ${yamlValue(v)}`);
    }
  }
  out.push('---', '', String(body).trim(), '');
  return out.join('\n');
}

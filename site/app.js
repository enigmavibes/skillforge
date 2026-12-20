// skillforge website — zero-dependency SPA.
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const app = $('#app');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} } };

let D; // library data
const state = { tool: store.get('sf.tool', 'claude'), cart: store.get('sf.cart', []), global: store.get('sf.global', false) };
const skillBy = (n) => D.skills.find((s) => s.name === n);
const domainBy = (id) => D.domains.find((d) => d.id === id);
const toolBy = (id) => D.tools.find((t) => t.id === id) || D.tools[0];
const rawUrl = (s, f = 'SKILL.md') => `raw/${s.path.replace(/^skills\//, '')}/${f}`;
const ghUrl = (s, f = 'SKILL.md') => `https://github.com/${D.repo}/blob/main/${s.path}/${f}`;
const editUrl = (s) => `https://github.com/${D.repo}/edit/main/${s.path}/SKILL.md`;

// ── UI helpers ──────────────────────────────────────────────
let toastTimer;
function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 1600);
}
async function copy(text, btn, label = 'Copied!') {
  try { await navigator.clipboard.writeText(text); } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: text });
    document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove();
  }
  toast(label);
  if (btn) { const o = btn.innerHTML; btn.classList.add('done'); btn.innerHTML = '✓ Copied'; setTimeout(() => { btn.classList.remove('done'); btn.innerHTML = o; }, 1300); }
}
function download(name, data, type = 'text/markdown') {
  const blob = data instanceof Blob ? data : new Blob([data], { type });
  const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(blob), download: name });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
function logo(t, cls = '') {
  if (!t) return '';
  return t.icon
    ? `<span class="logo-ico ${cls}" style="--c:${t.color}"><i style="--m:url(${t.icon})"></i></span>`
    : `<span class="logo-ico mono ${cls}" style="--c:${t.color}">${esc(t.mono)}</span>`;
}
const dchip = (id) => { const d = domainBy(id); return d ? `<a class="dchip" style="--c:${d.color}" href="#/domains/${d.id}">${d.icon} ${esc(d.title)}</a>` : ''; };

// ── commands ────────────────────────────────────────────────
const NPX = () => `npx ${D.npm}`;
function cmdFor(items, toolId = state.tool, global = state.global) {
  const list = Array.isArray(items) ? items : [items];
  return `${NPX()} add ${list.join(' ')} --to ${toolId}${global ? ' -g' : ''}`;
}
function cmdHtml(cmd) {
  return esc(cmd)
    .replace(/^(npx|skillforge)/, '<span class="k">$1</span>')
    .replace(/ (add|remove|search|show|use|export|new|validate) /, ' <span class="a">$1</span> ')
    .replace(/ (--?[a-z-]+)/g, ' <span class="f">$1</span>');
}
function cmdBox(cmd, id = '') {
  return `<div class="cmd"${id ? ` id="${id}"` : ''}><span class="prompt">$</span><code>${cmdHtml(cmd)}</code><button class="copy" data-copy="${esc(cmd)}">⧉ Copy</button></div>`;
}

// ── cart (pack builder) ─────────────────────────────────────
function setCart(list) {
  state.cart = [...new Set(list)].filter((n) => skillBy(n));
  store.set('sf.cart', state.cart);
  const c = $('#cartCount');
  c.textContent = state.cart.length;
  c.toggleAttribute('data-zero', !state.cart.length);
  $$('[data-toggle]').forEach((b) => { const on = state.cart.includes(b.dataset.toggle); b.classList.toggle('on', on); b.textContent = on ? '✓ In pack' : '+ Pack'; });
}
const toggleCart = (n) => { setCart(state.cart.includes(n) ? state.cart.filter((x) => x !== n) : [...state.cart, n]); toast(state.cart.includes(n) ? 'Added to your pack' : 'Removed from your pack'); };
const addBtn = (n) => `<button class="add-btn${state.cart.includes(n) ? ' on' : ''}" data-toggle="${n}">${state.cart.includes(n) ? '✓ In pack' : '+ Pack'}</button>`;

// ── tool picker ─────────────────────────────────────────────
function setTool(id) {
  state.tool = id;
  store.set('sf.tool', id);
  renderToolSwitch();
  route();
}
function renderToolSwitch() {
  const t = toolBy(state.tool);
  $('#toolSwitch').innerHTML = `<button class="tool-current" id="toolBtn" aria-haspopup="true" title="Install target">${logo(t)}<span class="tname">${esc(t.name)}</span> ▾</button>`;
  $('#toolBtn').onclick = (e) => {
    e.stopPropagation();
    const open = $('.tool-menu');
    if (open) return open.remove();
    const menu = document.createElement('div');
    menu.className = 'tool-menu';
    const group = (title, list) => `<h6>${title}</h6>` + list.map((x) => `<button class="tool-opt${x.id === state.tool ? ' on' : ''}" data-tool="${x.id}">${logo(x)} ${esc(x.name)}<small>${x.kind}</small></button>`).join('');
    menu.innerHTML = group('Native Agent Skills', D.tools.filter((x) => x.kind === 'skills')) + group('Rules & instructions files', D.tools.filter((x) => x.kind !== 'skills'));
    $('#toolSwitch').append(menu);
    menu.onclick = (ev) => { const b = ev.target.closest('[data-tool]'); if (b) { menu.remove(); setTool(b.dataset.tool); toast(`Commands now target ${toolBy(b.dataset.tool).name}`); } };
  };
}
document.addEventListener('click', (e) => { if (!e.target.closest('.tool-switch')) $('.tool-menu')?.remove(); });

// ── markdown ────────────────────────────────────────────────
function inline(s) {
  const codes = [];
  s = s.replace(/`([^`]+)`/g, (_, c) => `\u0000${codes.push(c) - 1}\u0000`);
  s = esc(s)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, u) => `<a href="${/^(https?:|#|\/)/.test(u) ? u : '#'}" target="_blank" rel="noopener">${t}</a>`);
  return s.replace(/\u0000(\d+)\u0000/g, (_, i) => (D && skillBy(codes[i]) ? `<a class="skill-link" href="#/skills/${codes[i]}"><code>${esc(codes[i])}</code></a>` : `<code>${esc(codes[i])}</code>`));
}
const slug = (s) => s.toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
function markdown(src) {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [];
  const toc = [];
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      const lang = line.slice(3).trim();
      const buf = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
      i++;
      out.push(`<pre>${lang ? `<span class="lang">${esc(lang)}</span>` : ''}<code>${esc(buf.join('\n'))}</code></pre>`);
      continue;
    }
    const h = line.match(/^(#{1,4})\s+(.+)$/);
    if (h) {
      const lvl = h[1].length;
      const id = slug(h[2]);
      if (lvl === 2) toc.push({ id, text: h[2].replace(/[*`]/g, '') });
      out.push(`<h${lvl} id="${id}">${inline(h[2])}</h${lvl}>`);
      i++;
      continue;
    }
    if (/^\s*([-*_])\s*\1\s*\1[\s\1]*$/.test(line)) { out.push('<hr>'); i++; continue; }
    if (/^>\s?/.test(line)) {
      const buf = [];
      while (i < lines.length && /^>\s?/.test(lines[i])) buf.push(lines[i++].replace(/^>\s?/, ''));
      out.push(`<blockquote>${inline(buf.join(' '))}</blockquote>`);
      continue;
    }
    if (/^\|.*\|\s*$/.test(line) && /^\|?\s*:?-{2,}/.test(lines[i + 1] || '')) {
      const row = (l) => l.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
      const head = row(line);
      i += 2;
      const body = [];
      while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) body.push(row(lines[i++]));
      out.push(`<table><thead><tr>${head.map((c) => `<th>${inline(c)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c) => `<td>${inline(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`);
      continue;
    }
    if (/^\s*([-*+]|\d+[.)])\s+/.test(line)) {
      const ordered = /^\s*\d+[.)]/.test(line);
      const items = [];
      while (i < lines.length && (/^\s*([-*+]|\d+[.)])\s+/.test(lines[i]) || (/^\s{2,}\S/.test(lines[i]) && items.length))) {
        const l = lines[i];
        if (/^\s*([-*+]|\d+[.)])\s+/.test(l) && !/^\s{2,}/.test(l)) items.push(l.replace(/^\s*([-*+]|\d+[.)])\s+/, ''));
        else if (/^\s{2,}([-*+]|\d+[.)])\s+/.test(l)) items.push('\u0001' + l.replace(/^\s*([-*+]|\d+[.)])\s+/, ''));
        else items[items.length - 1] += ' ' + l.trim();
        i++;
      }
      const li = items.map((t) => {
        const sub = t.startsWith('\u0001');
        const text = t.replace(/^\u0001/, '');
        const task = text.match(/^\[( |x|X)\]\s+(.*)$/);
        const cls = [task ? 'task' : '', task && task[1] !== ' ' ? 'done' : ''].filter(Boolean).join(' ');
        return `<li${cls ? ` class="${cls}"` : ''}${sub ? ' style="margin-left:22px"' : ''}>${inline(task ? task[2] : text)}</li>`;
      }).join('');
      out.push(ordered ? `<ol>${li}</ol>` : `<ul>${li}</ul>`);
      continue;
    }
    if (!line.trim()) { i++; continue; }
    const buf = [];
    while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|>|\s*([-*+]|\d+[.)])\s+|\|.*\|\s*$)/.test(lines[i])) buf.push(lines[i++]);
    if (!buf.length) { buf.push(lines[i++]); }
    out.push(`<p>${inline(buf.join(' '))}</p>`);
  }
  return { html: out.join('\n'), toc };
}
const stripFrontmatter = (t) => t.replace(/^\uFEFF?---\r?\n[\s\S]*?\r?\n---[ \t]*\r?\n?/, '').trim();

// ── zip (store) ─────────────────────────────────────────────
const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (b) => { let c = 0xffffffff; for (let i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; };
function zip(files) {
  const enc = new TextEncoder();
  const parts = [];
  const central = [];
  let off = 0;
  const date = ((2026 - 1980) << 9) | (1 << 5) | 1;
  for (const f of files) {
    const name = enc.encode(f.path);
    const data = typeof f.data === 'string' ? enc.encode(f.data) : new Uint8Array(f.data);
    const crc = crc32(data);
    const lh = new DataView(new ArrayBuffer(30));
    [[0, 0x04034b50, 4], [4, 20, 2], [6, 0x0800, 2], [8, 0, 2], [10, 0, 2], [12, date, 2], [14, crc, 4], [18, data.length, 4], [22, data.length, 4], [26, name.length, 2], [28, 0, 2]].forEach(([o, v, s]) => (s === 4 ? lh.setUint32(o, v, true) : lh.setUint16(o, v, true)));
    parts.push(lh, name, data);
    const ch = new DataView(new ArrayBuffer(46));
    [[0, 0x02014b50, 4], [4, 20, 2], [6, 20, 2], [8, 0x0800, 2], [10, 0, 2], [12, 0, 2], [14, date, 2], [16, crc, 4], [20, data.length, 4], [24, data.length, 4], [28, name.length, 2], [30, 0, 2], [32, 0, 2], [34, 0, 2], [36, 0, 2], [38, 0, 4], [42, off, 4]].forEach(([o, v, s]) => (s === 4 ? ch.setUint32(o, v, true) : ch.setUint16(o, v, true)));
    central.push(ch, name);
    off += 30 + name.length + data.length;
  }
  const size = central.reduce((n, p) => n + p.byteLength, 0);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, size, true); end.setUint32(16, off, true);
  return new Blob([...parts, ...central, end], { type: 'application/zip' });
}
const rawCache = new Map();
async function fetchRaw(s, f = 'SKILL.md') {
  const key = `${s.name}/${f}`;
  if (!rawCache.has(key)) rawCache.set(key, fetch(rawUrl(s, f)).then((r) => { if (!r.ok) throw new Error('not found'); return f.endsWith('.md') || f.endsWith('.txt') ? r.text() : r.arrayBuffer(); }));
  return rawCache.get(key);
}
async function zipSkills(names, fileName) {
  toast('Preparing your .zip…');
  const files = [];
  for (const n of names) { const s = skillBy(n); for (const f of s.files) files.push({ path: `${s.name}/${f}`, data: await fetchRaw(s, f) }); }
  download(fileName, zip(files));
}
async function promptFor(names) {
  const blocks = [];
  for (const n of names) { const s = skillBy(n); blocks.push(`<skill name="${s.name}" title="${s.title}">\n${s.description}\n\n${stripFrontmatter(await fetchRaw(s))}\n</skill>`); }
  return `You have access to the following expert skill${names.length > 1 ? 's' : ''}. Apply whichever are relevant to my requests, follow their workflows and checklists, and respect their output formats.\n\n${blocks.join('\n\n')}`;
}
async function bundleMd(names) {
  const parts = [];
  for (const n of names) parts.push((await fetchRaw(skillBy(n))).trim());
  return parts.join('\n\n---\n\n') + '\n';
}

// ── search ──────────────────────────────────────────────────
const tok = (s) => String(s || '').toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').match(/[a-z0-9+#.]+/g) || [];
function score(s, q) {
  let n = 0, hit = 0;
  const name = s.name, title = s.title.toLowerCase(), tags = s.tags.map((t) => t.toLowerCase()), desc = s.description.toLowerCase();
  for (const t of q) {
    let x = 0;
    if (name === t || s.topic === t) x += 14;
    if (tags.includes(t)) x += 9;
    if (name.split('-').includes(t)) x += 8;
    if (title.split(/\W+/).includes(t)) x += 6;
    if (s.domain.split('-').includes(t)) x += 5;
    if (t.length > 1 && (name.includes(t) || title.includes(t))) x += 3;
    if (t.length > 2 && tags.some((g) => g.includes(t))) x += 2;
    if (t.length > 2 && desc.includes(t)) x += 2;
    if (x) hit++;
    n += x;
  }
  return q.length ? n * (hit / q.length) : 0;
}
const searchSkills = (query, list = D.skills) => { const q = tok(query); return q.length ? list.map((s) => [s, score(s, q)]).filter((x) => x[1] > 0).sort((a, b) => b[1] - a[1]).map((x) => x[0]) : list; };

// ── views ───────────────────────────────────────────────────
function skillCard(s) {
  return `<div class="card hover">
    <div class="meta">${dchip(s.domain)}</div>
    <h3><a href="#/skills/${s.name}" style="color:inherit">${esc(s.title)}</a></h3>
    <p class="clamp">${esc(s.description)}</p>
    <div class="foot"><span class="tag">${esc(s.name)}</span>${addBtn(s.name)}</div>
  </div>`;
}

function viewHome() {
  const t = toolBy(state.tool);
  const featured = ['dockerfile-best-practices', 'code-review', 'prompt-engineering', 'rag-systems', 'web-accessibility', 'threat-modeling'].map(skillBy).filter(Boolean);
  const featPacks = ['fullstack-web', 'ai-engineer', 'devops-sre', 'startup-founder', 'job-hunt', 'student'].map((id) => D.packs.find((p) => p.id === id)).filter(Boolean);
  const all = [...D.tools.filter((x) => ['claude', 'codex', 'copilot', 'gemini', 'cursor', 'windsurf', 'cline', 'kiro', 'opencode', 'zed', 'junie', 'roo'].includes(x.id))];
  const chats = D.chats.filter((c) => ['claude-ai', 'chatgpt', 'gemini', 'le-chat', 'perplexity', 'deepseek', 'ollama'].includes(c.id));
  return `
  <section class="hero">
    <img class="hero-logo" src="assets/logo.svg" alt="skillforge logo" />
    <div><span class="eyebrow"><b>v${esc(D.version)}</b> ${D.skills.length} skills · ${D.domains.length} domains · ${D.tools.length + D.chats.length} AI tools</span></div>
    <h1>Expert skills for <span class="g">every AI</span>.</h1>
    <p class="lead">An open-source library of deep, battle-tested Agent Skills. Install one skill, a whole domain or your own pack into Claude Code, Codex, Copilot, Cursor, Gemini and more — with a single command. Or download it for any chat AI.</p>
    <div class="hero-cmd">${cmdBox(cmdFor('code-review', t.id), 'heroCmd')}<div class="hero-sub">Installing for ${logo(t)} <b>${esc(t.name)}</b> — <a href="#" data-open-tools>change tool</a> · no install needed, runs with <code>npx</code></div></div>
    <div class="hero-cta"><a class="btn btn-primary" href="#/skills">Browse ${D.skills.length} skills →</a><a class="btn btn-ghost" href="#/builder">Build your pack</a></div>
    <div class="stats">
      <span class="badge"><b>${D.skills.length}</b> deep skills</span>
      <span class="badge"><b>${D.domains.length}</b> domains</span>
      <span class="badge"><b>${D.packs.length}</b> curated packs</span>
      <span class="badge"><b>0</b> dependencies</span>
      <span class="badge">MIT · open standard</span>
    </div>
  </section>
  <div class="marquee">
    <p>Works with your AI</p>
    <div class="logo-row">${all.map((x) => `<button class="logo-pill${x.id === state.tool ? ' on' : ''}" data-tool="${x.id}">${logo(x)} ${esc(x.name.replace(' (rules)', ''))}</button>`).join('')}${chats.map((c) => `<a class="logo-pill" href="#/tools">${logo(c)} ${esc(c.name)}</a>`).join('')}</div>
  </div>

  <section class="section">
    <div class="section-head"><div><h2>Pick a domain</h2><p>Every skill is a focused, expert playbook — workflow, rules, checklist, examples and anti-patterns.</p></div><a class="btn btn-ghost btn-sm" href="#/domains">All domains →</a></div>
    <div class="grid">${D.domains.map((d) => `<a class="card domain-card" href="#/domains/${d.id}" style="--c:${d.color}"><div class="ico">${d.icon}</div><h3>${esc(d.title)}</h3><p>${esc(d.description)}</p><span class="count">${d.count} skills</span></a>`).join('')}</div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>How it works</h2><p>Skills follow the open <a href="https://agentskills.io" target="_blank" rel="noopener">Agent Skills</a> standard: a folder with a <code>SKILL.md</code>. Your AI loads them only when they're relevant.</p></div></div>
    <div class="steps">
      <div class="step"><h3>Find a skill</h3><p>Search the catalog, open a domain or start from a curated pack.</p>${cmdBox(`${NPX()} search "code review"`)}</div>
      <div class="step"><h3>Install it for your tool</h3><p>One command — auto-detects your project, or choose any tool with <code>--to</code>.</p>${cmdBox(cmdFor('pack:fullstack-web'))}</div>
      <div class="step"><h3>Use it anywhere</h3><p>No CLI? Download the <code>.zip</code> for Claude.ai or copy the prompt for ChatGPT, Gemini, Le Chat…</p><div class="btn-row"><a class="btn btn-ghost btn-sm" href="#/skills/code-review">See a skill page →</a></div></div>
    </div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Popular skills</h2><p>Hand-picked from the library. Add them to your pack with <b>+ Pack</b>.</p></div><a class="btn btn-ghost btn-sm" href="#/skills">All skills →</a></div>
    <div class="grid">${featured.map(skillCard).join('')}</div>
  </section>

  <section class="section">
    <div class="section-head"><div><h2>Curated packs</h2><p>Ready-made bundles for a role. Install a full pack in one line.</p></div><a class="btn btn-ghost btn-sm" href="#/packs">All ${D.packs.length} packs →</a></div>
    <div class="grid">${featPacks.map(packCard).join('')}</div>
  </section>

  <section class="section">
    <div class="feature-grid">
      <div class="feature"><div class="fi">📐</div><h3>Open standard</h3><p>Plain <code>SKILL.md</code> folders (agentskills.io). Readable, diffable, portable.</p></div>
      <div class="feature"><div class="fi">🔌</div><h3>${D.tools.length} install targets</h3><p>Native skills, Cursor/Windsurf/Kiro rules, AGENTS.md, Zed, Aider, plain .md and .zip.</p></div>
      <div class="feature"><div class="fi">🌍</div><h3>Install from anywhere</h3><p>Any skill on GitHub installs the same way: <code>add gh:owner/repo/path</code>.</p></div>
      <div class="feature"><div class="fi">🪶</div><h3>Zero dependencies</h3><p>A tiny Node CLI and library — no network unless you install from GitHub.</p></div>
    </div>
  </section>

  <div class="cta-band">
    <div><h2>Make a skill. Help everyone's AI get better.</h2><p>Every skill is one Markdown file. Scaffold it, write it, validate it, open a PR — CI checks the rest.</p></div>
    <div class="btn-row"><a class="btn btn-primary" href="#/docs/contributing">Contribute a skill</a><a class="btn btn-ghost" href="https://github.com/${D.repo}" target="_blank" rel="noopener">★ Star on GitHub</a></div>
  </div>`;
}

function packCard(p) {
  return `<a class="card pack-card" href="#/packs/${p.id}"><div class="ico">${p.icon}</div><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p><div class="skills-mini">${p.skills.slice(0, 5).map((n) => `<span>${esc(n)}</span>`).join('')}${p.skills.length > 5 ? `<span>+${p.skills.length - 5}</span>` : ''}</div><span class="count small">${p.skills.length} skills</span></a>`;
}

function viewSkills(params) {
  const q = params.get('q') || '';
  const dom = params.get('d') || '';
  return `
  <div class="page-head"><h1>Skills</h1><p>${D.skills.length} expert skills across ${D.domains.length} domains. Open one to read it and get the install command for your AI.</p></div>
  <div class="toolbar">
    <div class="searchbox"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" opacity=".6" d="M10 2a8 8 0 0 1 6.32 12.9l5.39 5.4-1.41 1.4-5.4-5.38A8 8 0 1 1 10 2Zm0 2a6 6 0 1 0 0 12 6 6 0 0 0 0-12Z"/></svg><input id="q" type="search" value="${esc(q)}" placeholder="Search: docker, cold email, overfitting, negotiation…" autocomplete="off" /><span class="count" id="resultCount"></span></div>
    <div class="filters" id="filters"><button class="chip${dom ? '' : ' on'}" data-d="">All</button>${D.domains.map((d) => `<button class="chip${dom === d.id ? ' on' : ''}" data-d="${d.id}">${d.icon} ${esc(d.title)} <span class="small">${d.count}</span></button>`).join('')}</div>
  </div>
  <div class="grid" id="results"></div>
  <div class="empty" id="noResults" hidden>No skill matches. <a href="#/docs/contributing">Write the first one?</a></div>`;
}
function mountSkills(params) {
  let q = params.get('q') || '';
  let dom = params.get('d') || '';
  const draw = () => {
    const list = searchSkills(q, D.skills.filter((s) => !dom || s.domain === dom));
    $('#results').innerHTML = list.map(skillCard).join('');
    $('#resultCount').textContent = `${list.length} skill${list.length === 1 ? '' : 's'}`;
    $('#noResults').hidden = !!list.length;
    const qs = new URLSearchParams(); if (q) qs.set('q', q); if (dom) qs.set('d', dom);
    history.replaceState(null, '', `#/skills${qs.toString() ? '?' + qs : ''}`);
  };
  $('#q').addEventListener('input', (e) => { q = e.target.value; draw(); });
  $('#filters').addEventListener('click', (e) => { const b = e.target.closest('[data-d]'); if (!b) return; dom = b.dataset.d; $$('#filters .chip').forEach((c) => c.classList.toggle('on', c === b)); draw(); });
  draw();
  if (!q) setTimeout(() => $('#q')?.focus({ preventScroll: true }), 50);
}

function installPanel(items, { label, zipName, single } = {}) {
  const t = toolBy(state.tool);
  const list = Array.isArray(items) ? items : [items];
  const native = D.tools.filter((x) => x.kind === 'skills');
  const other = D.tools.filter((x) => x.kind !== 'skills');
  const where = t.kind === 'append' ? `appended to <code>${esc(t.file)}</code>` : t.kind === 'zip' ? 'written as <code>.zip</code> bundles' : `in <code>${esc(state.global && t.global ? t.global : t.project)}/</code>`;
  return `<div class="panel" id="install">
    <h4>Install ${label ? esc(label) : ''}</h4>
    <div class="tabs"><button class="tab on" data-itab="cli">⌘ CLI</button><button class="tab" data-itab="chat">💬 Chat apps</button><button class="tab" data-itab="files">⬇ Files</button></div>
    <div data-ipane="cli">
      <div class="tool-grid">${[...native, ...other].map((x) => `<button class="tool-tile${x.id === t.id ? ' on' : ''}" data-tool="${x.id}" title="${esc(x.name)}">${logo(x, 'lg')}${esc(x.name.replace(' (any agent)', '').replace('JetBrains ', '').replace('Plain ', '').replace(' (Claude.ai upload)', ''))}</button>`).join('')}</div>
      ${cmdBox(cmdFor(list, t.id))}
      <div class="where">${logo(t)} ${esc(t.name)} — ${where}${t.global ? ` · <label><input type="checkbox" id="globalToggle"${state.global ? ' checked' : ''}/> global (all projects)</label>` : ''}</div>
      ${t.note ? `<div class="where">ℹ️ ${esc(t.note)}</div>` : ''}
    </div>
    <div data-ipane="chat" hidden>
      <div class="tool-grid">${D.chats.map((c, i) => `<button class="tool-tile${i === 0 ? ' on' : ''}" data-chat="${c.id}">${logo(c, 'lg')}${esc(c.name.replace(' / LM Studio', ''))}</button>`).join('')}</div>
      <p class="small" id="chatHow">${esc(D.chats[0].how)}</p>
      <div class="btn-row"><button class="btn btn-primary btn-sm" data-act="prompt">⧉ Copy prompt</button><button class="btn btn-ghost btn-sm" data-act="zip">⬇ .zip</button><button class="btn btn-ghost btn-sm" data-act="md">⬇ .md</button></div>
    </div>
    <div data-ipane="files" hidden>
      <p class="small">Plain files — use them with any tool, or commit them to your repo.</p>
      <div class="btn-row"><button class="btn btn-ghost btn-sm" data-act="zip">⬇ Download .zip</button><button class="btn btn-ghost btn-sm" data-act="md">⬇ ${single ? 'SKILL.md' : 'Combined .md'}</button><button class="btn btn-ghost btn-sm" data-act="raw">⧉ Copy Markdown</button></div>
      <div style="margin-top:12px">${cmdBox(`${NPX()} export ${list.join(' ')} -o ${zipName || 'skills.zip'}`)}</div>
    </div>
  </div>`;
}
function mountInstall(items, zipName, mdName) {
  const list = Array.isArray(items) ? items : [items];
  const root = $('#install');
  if (!root) return;
  root.addEventListener('click', async (e) => {
    const tab = e.target.closest('[data-itab]');
    if (tab) { $$('[data-itab]', root).forEach((x) => x.classList.toggle('on', x === tab)); $$('[data-ipane]', root).forEach((p) => (p.hidden = p.dataset.ipane !== tab.dataset.itab)); return; }
    const chat = e.target.closest('[data-chat]');
    if (chat) { $$('[data-chat]', root).forEach((x) => x.classList.toggle('on', x === chat)); $('#chatHow').textContent = D.chats.find((c) => c.id === chat.dataset.chat).how; return; }
    const act = e.target.closest('[data-act]')?.dataset.act;
    if (act === 'prompt') copy(await promptFor(list), e.target.closest('button'), 'Prompt copied — paste it into your AI');
    if (act === 'zip') zipSkills(list, zipName);
    if (act === 'md') download(mdName, await bundleMd(list));
    if (act === 'raw') copy(await bundleMd(list), e.target.closest('button'));
  });
  $('#globalToggle')?.addEventListener('change', (e) => { state.global = e.target.checked; store.set('sf.global', state.global); route(); });
}

async function viewSkill(name) {
  const s = skillBy(name);
  if (!s) return viewNotFound();
  const d = domainBy(s.domain);
  const raw = await fetchRaw(s).catch(() => '');
  const { html, toc } = markdown(stripFrontmatter(raw).replace(/^#\s+.+\n+/, ''));
  const related = D.skills.filter((x) => x.domain === s.domain && x.name !== s.name).slice(0, 4);
  const inPacks = D.packs.filter((p) => p.skills.includes(s.name));
  document.title = `${s.title} — skillforge`;
  return `
  <div class="page-head" style="padding-bottom:18px">
    <div class="crumbs"><a href="#/skills">Skills</a> / <a href="#/domains/${d.id}">${esc(d.title)}</a> / ${esc(s.name)}</div>
    <h1>${esc(s.title)}</h1>
    <div class="meta" style="display:flex;gap:8px;flex-wrap:wrap;margin:14px 0 4px">${dchip(s.domain)}${s.tags.slice(0, 6).map((t) => `<span class="tag">#${esc(t)}</span>`).join(' ')}</div>
    <p style="margin-top:0">${esc(s.description)}</p>
    <div class="btn-row">${addBtn(s.name)}<a class="btn btn-ghost btn-sm" href="${ghUrl(s)}" target="_blank" rel="noopener">View on GitHub</a><a class="btn btn-ghost btn-sm" href="${editUrl(s)}" target="_blank" rel="noopener">✎ Improve this skill</a></div>
  </div>
  <div class="skill-layout">
    <article class="md panel" style="padding:34px">${html || '<p>Could not load this skill.</p>'}</article>
    <aside class="sidebar">
      ${installPanel(s.name, { label: 'this skill', zipName: `${s.name}.zip`, single: true })}
      <div class="panel"><h4>Details</h4><dl class="kv"><dt>Name</dt><dd><code>${esc(s.name)}</code></dd><dt>Domain</dt><dd>${esc(d.title)}</dd><dt>Version</dt><dd>${esc(s.version)}</dd><dt>License</dt><dd>${esc(s.license)}</dd><dt>Size</dt><dd>${s.lines} lines</dd>${s.author ? `<dt>Author</dt><dd><a href="https://github.com/${esc(s.author)}" target="_blank" rel="noopener">@${esc(s.author)}</a></dd>` : ''}</dl></div>
      ${toc.length ? `<div class="panel toc"><h4>On this page</h4>${toc.map((x) => `<a href="#/skills/${s.name}" data-scroll="${x.id}">${esc(x.text)}</a>`).join('')}</div>` : ''}
      ${s.files.length > 1 ? `<div class="panel"><h4>Files</h4><ul class="file-list">${s.files.map((f) => `<li>📄 <a href="${rawUrl(s, f)}" target="_blank">${esc(f)}</a></li>`).join('')}</ul></div>` : ''}
      ${inPacks.length ? `<div class="panel"><h4>In packs</h4><div class="btn-row" style="margin:0">${inPacks.map((p) => `<a class="chip" href="#/packs/${p.id}">${p.icon} ${esc(p.title)}</a>`).join('')}</div></div>` : ''}
    </aside>
  </div>
  ${related.length ? `<section class="section"><div class="section-head"><h2>More in ${esc(d.title)}</h2></div><div class="grid">${related.map(skillCard).join('')}</div></section>` : ''}`;
}

function viewDomains() {
  return `<div class="page-head"><h1>Domains</h1><p>${D.domains.length} domains. Install a whole domain at once with <code>add domain:&lt;id&gt;</code>.</p></div>
  <div class="grid">${D.domains.map((d) => `<a class="card domain-card" href="#/domains/${d.id}" style="--c:${d.color}"><div class="ico">${d.icon}</div><h3>${esc(d.title)}</h3><p>${esc(d.description)}</p><span class="count">${d.count} skills · <code>domain:${d.id}</code></span></a>`).join('')}</div>`;
}
function viewDomain(id) {
  const d = domainBy(id);
  if (!d) return viewNotFound();
  const list = D.skills.filter((s) => s.domain === id);
  document.title = `${d.title} skills — skillforge`;
  return `<div class="page-head"><div class="crumbs"><a href="#/domains">Domains</a> / ${esc(d.title)}</div><h1>${d.icon} ${esc(d.title)}</h1><p>${esc(d.description)} · ${list.length} skills</p></div>
  <div class="skill-layout"><div class="grid">${list.map(skillCard).join('')}</div>
  <aside class="sidebar">${installPanel(`domain:${id}`, { label: 'the whole domain', zipName: `${id}-skills.zip` })}
  <div class="panel"><h4>Add all to my pack</h4><button class="btn btn-ghost btn-sm" data-addall="${list.map((s) => s.name).join(',')}">+ Add ${list.length} skills</button></div></aside></div>`;
}

function viewPacks() {
  return `<div class="page-head"><h1>Packs</h1><p>Curated bundles for a role or goal — or <a href="#/builder">build your own</a> and share it.</p></div>
  <div class="grid">${D.packs.map(packCard).join('')}</div>
  <div class="cta-band"><div><h2>Need a different mix?</h2><p>Use <b>+ Pack</b> on any skill, then install or download your custom pack in one click.</p></div><a class="btn btn-primary" href="#/builder">Open the pack builder</a></div>`;
}
function viewPack(id) {
  const p = D.packs.find((x) => x.id === id);
  if (!p) return viewNotFound();
  const list = p.skills.map(skillBy).filter(Boolean);
  document.title = `${p.title} pack — skillforge`;
  return `<div class="page-head"><div class="crumbs"><a href="#/packs">Packs</a> / ${esc(p.title)}</div><h1>${p.icon} ${esc(p.title)}</h1><p>${esc(p.description)} · ${list.length} skills</p></div>
  <div class="skill-layout"><div class="grid">${list.map(skillCard).join('')}</div>
  <aside class="sidebar">${installPanel(`pack:${id}`, { label: 'this pack', zipName: `${id}-pack.zip` })}
  <div class="panel"><h4>Customize</h4><p class="small">Copy this pack into the builder, then add or remove skills.</p><button class="btn btn-ghost btn-sm" data-addall="${p.skills.join(',')}" data-go="builder">Customize in builder →</button></div></aside></div>`;
}

function viewBuilder(params) {
  if (params.get('s')) setCart(params.get('s').split(','));
  const list = state.cart.map(skillBy).filter(Boolean);
  const share = `${location.origin}${location.pathname}#/builder?s=${state.cart.join(',')}`;
  return `<div class="page-head"><h1>📦 Pack builder</h1><p>Assemble exactly the skills you want, then install them for your AI in one command — or download them as a <code>.zip</code> / <code>.md</code>.</p></div>
  <div class="builder">
    <div>
      <div class="searchbox" style="margin-bottom:14px"><input id="bq" type="search" placeholder="Add skills: type to search…" autocomplete="off" /></div>
      <div class="picked" id="suggest"></div>
      <h3 style="margin:26px 0 12px">Your pack · ${list.length} skill${list.length === 1 ? '' : 's'}</h3>
      <div class="picked">${list.length ? list.map((s) => `<div class="picked-row">${domainBy(s.domain).icon}<div class="t"><b>${esc(s.title)}</b><small>${esc(s.name)}</small></div><button class="x" data-remove="${s.name}" aria-label="Remove">✕</button></div>`).join('') : '<div class="empty" style="padding:40px">Your pack is empty — search above, or use <b>+ Pack</b> on any skill or <a href="#/packs">start from a curated pack</a>.</div>'}</div>
      ${list.length ? `<div class="btn-row"><button class="btn btn-ghost btn-sm" id="clearCart">Clear</button><button class="btn btn-ghost btn-sm" data-copy="${esc(share)}">🔗 Copy share link</button></div>` : ''}
    </div>
    <aside class="sidebar">${list.length ? installPanel(state.cart, { label: 'your pack', zipName: 'my-skills.zip' }) : '<div class="panel"><h4>Install</h4><p class="small">Add skills to get your command.</p></div>'}</aside>
  </div>`;
}
function mountBuilder() {
  const bq = $('#bq');
  const draw = () => {
    const q = bq.value.trim();
    $('#suggest').innerHTML = q ? searchSkills(q).slice(0, 6).map((s) => `<div class="picked-row">${domainBy(s.domain).icon}<div class="t"><b>${esc(s.title)}</b><small>${esc(s.name)}</small></div>${addBtn(s.name)}</div>`).join('') || '<p class="small">No match.</p>' : '';
  };
  bq.addEventListener('input', draw);
  $('#clearCart')?.addEventListener('click', () => { setCart([]); route(); });
  if (state.cart.length) mountInstall(state.cart, 'my-skills.zip', 'my-skills.md');
}

function viewTools() {
  const card = (t) => `<div class="card tool-card">${logo(t, 'lg')}<div class="body"><div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap"><h3>${esc(t.name)}</h3><span class="kind">${t.kind}</span></div>
    ${t.kind === 'append' ? `<code>${esc(t.file)}</code>` : t.project ? `<code>${esc(t.project)}/</code>${t.global ? ` <span class="small">· global <code>${esc(t.global)}</code></span>` : ''}` : ''}
    ${t.note ? `<p class="small">${esc(t.note)}</p>` : ''}
    <div style="margin-top:6px">${cmdBox(cmdFor('code-review', t.id))}</div></div></div>`;
  return `<div class="page-head"><h1>Supported AI tools</h1><p>skillforge installs skills where each tool expects them. Native Agent Skills tools get the full folder; others get converted rules or instructions files.</p></div>
  <div class="section-head"><h2>Native Agent Skills</h2></div><div class="grid">${D.tools.filter((t) => t.kind === 'skills').map(card).join('')}</div>
  <div class="section-head" style="margin-top:46px"><h2>Rules, instructions & files</h2></div><div class="grid">${D.tools.filter((t) => t.kind !== 'skills').map(card).join('')}</div>
  <div class="section-head" style="margin-top:46px"><div><h2>Chat apps</h2><p>No filesystem? Every skill page has <b>Copy prompt</b> and <b>.zip</b> buttons.</p></div></div>
  <div class="grid">${D.chats.map((c) => `<div class="card tool-card">${logo(c, 'lg')}<div class="body"><h3>${esc(c.name)}</h3><p>${esc(c.how)}</p></div></div>`).join('')}</div>`;
}

function viewCommunity() {
  const list = D.community;
  return `<div class="page-head"><h1>Community skills</h1><p>Great skills published by others, verified and installable straight from their source repository — licensed by their authors.</p></div>
  ${list.length ? `<div class="grid">${list.map((c) => `<div class="card"><div class="meta">${dchip(c.domain)}<span class="tag">★ ${Number(c.stars || 0).toLocaleString()}</span></div><h3>${esc(c.title || c.name)}</h3><p class="clamp">${esc(c.description)}</p><p class="small">${esc(c.repo)} · ${esc(c.license || 'see repo')}</p>${cmdBox(`${NPX()} add gh:${c.repo}/${c.path} --to ${state.tool}`)}<div class="foot"><a href="${esc(c.url)}" target="_blank" rel="noopener">Source →</a></div></div>`).join('')}</div>` : '<div class="empty">Coming soon.</div>'}
  <div class="cta-band"><div><h2>Install any skill from GitHub</h2><p>Paste a folder URL or use the <code>gh:</code> shorthand — it works with every target.</p></div>${cmdBox(`${NPX()} add https://github.com/owner/repo/tree/main/skills/name --to ${state.tool}`)}</div>`;
}

const DOCS = {
  'getting-started': ['Getting started', () => `# Getting started

skillforge is a library of expert **Agent Skills** plus a tiny CLI that installs them into the AI tools you use. A skill is a folder with a \`SKILL.md\` file: YAML frontmatter (\`name\`, \`description\`) and Markdown instructions. Agents read the description and load the skill only when it's relevant.

## Install a skill

\`\`\`bash
${NPX()} add code-review                 # auto-detects your tool, defaults to Claude Code
${NPX()} add code-review --to cursor     # choose the tool
${NPX()} add code-review -g              # for all your projects
\`\`\`

## Install many at once

\`\`\`bash
${NPX()} add domain:security             # a whole domain
${NPX()} add pack:fullstack-web          # a curated pack
${NPX()} add rag-systems llm-evals --to claude,cursor
\`\`\`

## Install from GitHub

\`\`\`bash
${NPX()} add gh:anthropics/skills/skills/frontend-design
${NPX()} add https://github.com/owner/repo/tree/main/skills/my-skill
\`\`\`

## Chat apps (no CLI)

Open any skill page → **Chat apps**: download the \`.zip\` for Claude.ai (*Settings › Capabilities › Skills*), or **Copy prompt** for ChatGPT, Gemini, Le Chat, Perplexity, DeepSeek or a local model.

## Install globally (optional)

\`\`\`bash
npm install -g ${D.npm}
skillforge --help
\`\`\``],
  cli: ['CLI reference', () => `# CLI reference

| Command | What it does |
| --- | --- |
| \`add <items…>\` | Install skills, \`domain:<id>\`, \`pack:<id>\`, \`gh:owner/repo/path\` or a local folder |
| \`remove <skill…>\` | Uninstall from the selected tool(s) |
| \`installed\` | List installed skills per tool |
| \`search <query>\` | Ranked search (\`-d <domain>\`, \`-n <limit>\`, \`--json\`) |
| \`show <skill>\` | Read a skill in the terminal (\`--raw\` for the file) |
| \`list\` · \`domains\` · \`packs [id]\` · \`targets\` · \`community\` | Browse |
| \`use <query or skills…>\` | Print skills as model context (\`--format markdown|claude|openai|gemini|mistral|ollama|json|raw\`) |
| \`export <items…> -o file\` | Write a \`.zip\`, \`.md\` or \`.json\` bundle |
| \`new <domain> <name>\` | Scaffold a skill from the template |
| \`validate\` | Check every skill against the spec and quality bar |
| \`build\` | Regenerate \`index.json\` |

## Options

| Option | Meaning |
| --- | --- |
| \`--to <tool[,tool]>\` | ${D.tools.map((t) => `\`${t.id}\``).join(', ')} |
| \`-g, --global\` | Install in your user folder instead of the project |
| \`--dir <path>\` | Custom destination |
| \`--force\` | Overwrite skills that already exist |
| \`--dry-run\` | Show what would happen |

Without \`--to\`, skillforge installs for every tool it detects in the current folder (\`.claude/\`, \`.cursor/\`, \`.windsurf/\`, \`AGENTS.md\`…) and falls back to Claude Code.`],
  api: ['Library API', () => `# Library API

Use skills programmatically with any model SDK.

\`\`\`js
import { skillsFor, search, getSkill, render } from '${D.npm}';

// best skills for a task, formatted for your model
const { system } = skillsFor('review this Dockerfile', { format: 'claude', limit: 2 });
const messages = skillsFor('write a cold email', { format: 'openai' });
const gemini = skillsFor('plan an A/B test', { format: 'gemini' });

// or search + render yourself
const hits = search('rag evaluation', { limit: 3 });
const prompt = render(hits, { format: 'markdown' });
\`\`\`

## With the Claude API

\`\`\`js
import Anthropic from '@anthropic-ai/sdk';
import { skillsFor } from '${D.npm}';

const task = 'Review this Dockerfile for size and security.';
const { system } = skillsFor(task, { format: 'claude', limit: 2 });
const res = await new Anthropic().messages.create({
  model: 'claude-opus-4-8', max_tokens: 2048, system,
  messages: [{ role: 'user', content: task }],
});
\`\`\`

| Function | Returns |
| --- | --- |
| \`search(query, { domain, limit })\` | Ranked skill records |
| \`skillsFor(query, { format, limit, domain })\` | A payload for your model |
| \`render(skills, { format })\` | \`markdown\` string · \`claude\` → \`{system}\` · \`openai\`/\`mistral\` → messages · \`gemini\` → \`{systemInstruction}\` · \`json\` |
| \`getSkill(name)\` | One skill with body |
| \`installSkill(skill, target, opts)\` | Install programmatically |`],
  contributing: ['Contributing', () => `# Contribute a skill

Everything lives in one predictable place:

\`\`\`text
skills/<domain>/<skill-name>/SKILL.md   ← the skill (plus optional references/, scripts/)
skills/<domain>/domain.json             ← domain title, icon, description
packs/<pack>.json                       ← curated packs (a list of skill names)
templates/SKILL.md                      ← the template
\`\`\`

## 1. Scaffold

\`\`\`bash
git clone https://github.com/${D.repo} && cd skillforge
npm run new -- devops-cloud helm-charts
\`\`\`

## 2. Write it

Follow the template sections: **When to use → Workflow → Best practices → Checklist → Examples → Anti-patterns → Output format**. Be specific (numbers, commands, thresholds) and original. Aim for 120–260 lines.

## 3. Check and open a PR

\`\`\`bash
npm run check     # validate + tests
\`\`\`

CI validates every pull request. No generated files to commit — the index and website are built automatically.

## Improve an existing skill

Every skill page has **✎ Improve this skill**, which opens the file in GitHub's editor — fix it and propose the change in your browser.

## Quality bar

- Frontmatter follows the Agent Skills spec: \`name\` = folder name (lowercase-hyphen), \`description\` says what it does **and** "Use when…".
- Expert-level and actionable — no generic advice.
- Model-neutral; defensive-only for security; a "not professional advice" note for money/health/legal.`],
};
function viewDocs(page = 'getting-started') {
  const entry = DOCS[page] || DOCS['getting-started'];
  const { html } = markdown(entry[1]());
  document.title = `${entry[0]} — skillforge docs`;
  return `<div class="page-head" style="padding-bottom:20px"><h1>Docs</h1></div><div class="docs"><nav class="docs-nav">${Object.entries(DOCS).map(([id, [t]]) => `<a href="#/docs/${id}" class="${id === page ? 'active' : ''}">${t}</a>`).join('')}</nav><article class="md panel" style="padding:34px">${html}</article></div>`;
}
const viewNotFound = () => `<div class="empty"><h1>Not found</h1><p>That page doesn't exist. <a href="#/skills">Browse skills →</a></p></div>`;

// ── router ──────────────────────────────────────────────────
async function route() {
  const [path, qs] = (location.hash.slice(1) || '/').split('?');
  const params = new URLSearchParams(qs || '');
  const parts = path.split('/').filter(Boolean);
  const [top, id] = parts;
  document.title = 'skillforge — expert skills for every AI';
  $$('#nav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === top));
  $('#nav').classList.remove('open');
  let html;
  if (!top) html = viewHome();
  else if (top === 'skills' && id) html = await viewSkill(id);
  else if (top === 'skills') html = viewSkills(params);
  else if (top === 'domains' && id) html = viewDomain(id);
  else if (top === 'domains') html = viewDomains();
  else if (top === 'packs' && id) html = viewPack(id);
  else if (top === 'packs') html = viewPacks();
  else if (top === 'builder') html = viewBuilder(params);
  else if (top === 'tools') html = viewTools();
  else if (top === 'community') html = viewCommunity();
  else if (top === 'docs') html = viewDocs(id);
  else html = viewNotFound();
  app.innerHTML = html;
  if (top === 'skills' && !id) mountSkills(params);
  if (top === 'skills' && id) mountInstall(id, `${id}.zip`, 'SKILL.md');
  if (top === 'domains' && id) mountInstall(`domain:${id}`.replace('domain:', '') && D.skills.filter((s) => s.domain === id).map((s) => s.name), `${id}-skills.zip`, `${id}-skills.md`);
  if (top === 'packs' && id) { const p = D.packs.find((x) => x.id === id); if (p) mountInstall(p.skills, `${id}-pack.zip`, `${id}-pack.md`); }
  if (top === 'builder') mountBuilder();
  if (!(top === 'skills' && !id) && !location.hash.includes('#top')) window.scrollTo({ top: 0, behavior: 'instant' });
}

// global delegated handlers
document.addEventListener('click', (e) => {
  const c = e.target.closest('[data-copy]');
  if (c) { e.preventDefault(); copy(c.dataset.copy, c.classList.contains('copy') ? c : null); return; }
  const tg = e.target.closest('[data-toggle]');
  if (tg) { e.preventDefault(); toggleCart(tg.dataset.toggle); if (location.hash.startsWith('#/builder')) route(); return; }
  const tl = e.target.closest('[data-tool]');
  if (tl && !e.target.closest('.tool-menu')) { e.preventDefault(); setTool(tl.dataset.tool); return; }
  const rm = e.target.closest('[data-remove]');
  if (rm) { setCart(state.cart.filter((n) => n !== rm.dataset.remove)); route(); return; }
  const aa = e.target.closest('[data-addall]');
  if (aa) { setCart([...state.cart, ...aa.dataset.addall.split(',')]); toast('Added to your pack'); if (aa.dataset.go) location.hash = '#/builder'; return; }
  const sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); document.getElementById(sc.dataset.scroll)?.scrollIntoView({ behavior: 'smooth' }); return; }
  if (e.target.closest('[data-open-tools]')) { e.preventDefault(); $('#toolBtn').click(); window.scrollTo({ top: 0, behavior: 'smooth' }); }
});
$('#menuBtn').addEventListener('click', () => $('#nav').classList.toggle('open'));

// ── command palette ─────────────────────────────────────────
let palSel = 0;
function openPalette() { $('#palette').hidden = false; $('#paletteInput').value = ''; drawPalette(); $('#paletteInput').focus(); }
function closePalette() { $('#palette').hidden = true; }
function palItems(q) {
  const skills = searchSkills(q).slice(0, q ? 8 : 6).map((s) => ({ href: `#/skills/${s.name}`, icon: domainBy(s.domain).icon, label: s.title, hint: s.domain }));
  const ql = q.toLowerCase();
  const doms = D.domains.filter((d) => !q || d.title.toLowerCase().includes(ql) || d.id.includes(ql)).slice(0, 3).map((d) => ({ href: `#/domains/${d.id}`, icon: d.icon, label: d.title, hint: 'domain' }));
  const packs = D.packs.filter((p) => !q || p.title.toLowerCase().includes(ql) || p.id.includes(ql)).slice(0, 3).map((p) => ({ href: `#/packs/${p.id}`, icon: p.icon, label: p.title, hint: 'pack' }));
  return [...skills, ...doms, ...packs];
}
function drawPalette() {
  const items = palItems($('#paletteInput').value.trim());
  palSel = Math.min(palSel, Math.max(items.length - 1, 0));
  $('#paletteResults').innerHTML = items.map((it, i) => `<a class="palette-item${i === palSel ? ' sel' : ''}" href="${it.href}"><span class="pi">${it.icon}</span>${esc(it.label)}<small>${esc(it.hint)}</small></a>`).join('') || '<p class="small" style="padding:12px">No results</p>';
}
$('#openPalette').addEventListener('click', openPalette);
$('#paletteInput').addEventListener('input', () => { palSel = 0; drawPalette(); });
$('#palette').addEventListener('click', (e) => { if (e.target.id === 'palette' || e.target.closest('.palette-item')) closePalette(); });
document.addEventListener('keydown', (e) => {
  const typing = /INPUT|TEXTAREA/.test(document.activeElement?.tagName);
  if ((e.key === '/' && !typing) || (e.key === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); openPalette(); return; }
  if ($('#palette').hidden) return;
  const items = $$('.palette-item');
  if (e.key === 'Escape') closePalette();
  if (e.key === 'ArrowDown') { e.preventDefault(); palSel = Math.min(palSel + 1, items.length - 1); drawPalette(); }
  if (e.key === 'ArrowUp') { e.preventDefault(); palSel = Math.max(palSel - 1, 0); drawPalette(); }
  if (e.key === 'Enter' && items[palSel]) { location.hash = items[palSel].getAttribute('href'); closePalette(); }
});

// ── boot ────────────────────────────────────────────────────
fetch('data/library.json').then((r) => r.json()).then((data) => {
  D = data;
  if (!D.tools.some((t) => t.id === state.tool)) state.tool = 'claude';
  renderToolSwitch();
  setCart(state.cart);
  window.addEventListener('hashchange', route);
  route();
}).catch(() => { app.innerHTML = '<div class="empty">Could not load the library.</div>'; });

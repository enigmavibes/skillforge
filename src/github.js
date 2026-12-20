// Fetch a skill folder straight from GitHub (zero dependencies).
// Accepts: gh:owner/repo/path/to/skill[@ref]  or  https://github.com/owner/repo/tree/<ref>/path
import https from 'node:https';
import { mkdirSync, writeFileSync, mkdtempSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';

export function parseGithubSpec(spec) {
  let m = spec.match(/^https?:\/\/github\.com\/([^/]+)\/([^/]+)\/(?:tree|blob)\/([^/]+)\/?(.*)$/);
  if (m) return { owner: m[1], repo: m[2].replace(/\.git$/, ''), ref: m[3], path: m[4].replace(/\/?SKILL\.md$/, '').replace(/\/$/, '') };
  m = spec.match(/^(?:gh:|github:)([^/@]+)\/([^/@]+)(?:\/([^@]*))?(?:@(.+))?$/);
  if (m) return { owner: m[1], repo: m[2], path: (m[3] || '').replace(/\/?SKILL\.md$/, '').replace(/\/$/, ''), ref: m[4] || '' };
  return null;
}

function get(url, { json = false, redirects = 5 } = {}) {
  return new Promise((resolve, reject) => {
    const headers = { 'User-Agent': 'skillforge-cli', Accept: json ? 'application/vnd.github+json' : '*/*' };
    if (process.env.GITHUB_TOKEN && url.startsWith('https://api.github.com')) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    https.get(url, { headers, timeout: 20000 }, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location && redirects > 0) {
        res.resume();
        return resolve(get(new URL(res.headers.location, url).toString(), { json, redirects: redirects - 1 }));
      }
      const chunks = [];
      res.on('data', (c) => chunks.push(c));
      res.on('end', () => {
        const buf = Buffer.concat(chunks);
        if (res.statusCode === 403 && /rate limit/i.test(buf.toString())) return reject(new Error('GitHub API rate limit reached — set GITHUB_TOKEN and retry'));
        if (res.statusCode !== 200) return reject(new Error(`GitHub request failed (${res.statusCode}) for ${url}`));
        try { resolve(json ? JSON.parse(buf.toString('utf8')) : buf); } catch (e) { reject(e); }
      });
    }).on('timeout', function () { this.destroy(new Error(`timeout fetching ${url}`)); }).on('error', reject);
  });
}

/** Download a GitHub skill folder into a temp dir. Returns the local folder path. */
export async function fetchGithubSkill(spec, { maxFiles = 200 } = {}) {
  const g = typeof spec === 'string' ? parseGithubSpec(spec) : spec;
  if (!g) throw new Error(`not a GitHub skill reference: ${spec}`);
  const api = (p) => `https://api.github.com/repos/${g.owner}/${g.repo}/contents/${p.split('/').map(encodeURIComponent).join('/')}${g.ref ? `?ref=${encodeURIComponent(g.ref)}` : ''}`;
  const name = (g.path.split('/').pop() || g.repo).toLowerCase();
  const out = join(mkdtempSync(join(tmpdir(), 'skillforge-')), name);
  let count = 0;
  async function walk(p, dest) {
    const listing = await get(api(p), { json: true });
    const entries = Array.isArray(listing) ? listing : [listing];
    for (const e of entries) {
      if (++count > maxFiles) throw new Error(`skill folder has more than ${maxFiles} files — refusing`);
      if (e.type === 'dir') await walk(e.path, join(dest, e.name));
      else if (e.type === 'file') {
        const data = await get(e.download_url);
        mkdirSync(dirname(join(dest, e.name)), { recursive: true });
        writeFileSync(join(dest, e.name), data);
      }
    }
  }
  await walk(g.path, out);
  return out;
}

// gen-chart-versions.mjs, regenerate src/data/chart-versions.json: for every chart, each version
// its Chart.yaml carried on the charts repo's main branch, with the appVersion it deployed and the
// commit date, newest first. This answers "which app does chart version X install" for past
// releases too (decision 2026-12-13, _plan-artifacts/chart-versioning-proposal.md, option F).
// Reads git history locally, then keeps only the versions GHCR serves: a failed release leaves one on
// main that nobody can install. The chart pages take their version list from this file.
// Run after sync-catalog:  node scripts/gen-chart-versions.mjs [path/to/charts-repo]

import { execFileSync } from 'node:child_process';
import { existsSync, writeFileSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const charts = resolve(process.argv[2] ?? resolve(root, '../charts'));
if (!existsSync(resolve(charts, 'quench'))) {
  // CI and the deploy build have no charts checkout: keep the committed file.
  console.warn(`gen-chart-versions: no charts repo at ${charts}, src/data/chart-versions.json left as is`);
  process.exit(0);
}

// One pass, oldest first. A diff shows appVersion only when it changes, so carry it per chart.
const log = execFileSync(
  'git',
  ['-C', charts, 'log', '--reverse', '--format=%x01%cs', '-p', '--no-renames', 'origin/main', '--', 'quench/*/Chart.yaml'],
  { encoding: 'utf8', maxBuffer: 512 * 1024 * 1024 },
);

const unquote = (s) => s.trim().replace(/^["']|["']$/g, '');
const app = {}; // slug -> current appVersion
const out = {}; // slug -> [{version, appVersion, date}]
let date = '', slug = '', pending = null;

const flush = () => {
  if (!pending) return;
  const list = (out[slug] ??= []);
  const v = { version: pending, appVersion: app[slug] ?? null, date };
  const i = list.findIndex((e) => e.version === v.version);
  if (i < 0) list.push(v); else list[i].appVersion = v.appVersion; // same version re-edited: keep first date
  pending = null;
};

for (const line of log.split('\n')) {
  if (line.startsWith('\x01')) { flush(); date = line.slice(1); continue; } // commit marker (a hunk header also starts with @)
  const f = line.match(/^\+\+\+ b\/quench\/([^/]+)\/Chart\.yaml$/);
  if (f) { flush(); slug = f[1]; continue; }
  if (line.startsWith('diff --git')) { flush(); continue; }
  const m = line.match(/^\+(version|appVersion):\s*(.+)$/);
  if (!m || !slug) continue;
  if (m[1] === 'appVersion') app[slug] = unquote(m[2]);
  else pending = unquote(m[2]);
}
flush();

// Every tag of a chart package. No package yet (404/403) means nothing was published.
async function publishedTags(slug) {
  const repo = `quenchworks/charts/${slug}`;
  for (let attempt = 1; ; attempt++) {
    try {
      const tok = await fetch(`https://ghcr.io/token?scope=repository:${repo}:pull`);
      if ([401, 403, 404].includes(tok.status)) return new Set();
      if (!tok.ok) throw new Error(`token ${tok.status}`);
      const headers = { authorization: `Bearer ${(await tok.json()).token}` };
      const tags = new Set();
      let url = `https://ghcr.io/v2/${repo}/tags/list?n=1000`;
      while (url) {
        const res = await fetch(url, { headers });
        if (res.status === 404 || res.status === 403) return tags;
        if (!res.ok) throw new Error(`tags ${res.status}`);
        for (const t of (await res.json()).tags ?? []) tags.add(t);
        const next = res.headers.get('link')?.match(/<([^>]+)>;\s*rel="next"/)?.[1];
        url = next && new URL(next, url).href;
      }
      return tags;
    } catch (err) {
      if (attempt === 4) throw new Error(`cannot list ${slug} on GHCR (${err.message}); refusing to guess`);
      await new Promise((r) => setTimeout(r, 1000 * attempt));
    }
  }
}

const slugs = Object.keys(out).sort();
let dropped = 0;
for (let i = 0; i < slugs.length; i += 12) {
  await Promise.all(slugs.slice(i, i + 12).map(async (k) => {
    const tags = await publishedTags(k);
    const kept = out[k].filter((v) => tags.has(v.version));
    dropped += out[k].length - kept.length;
    out[k] = kept;
  }));
}
const sorted = Object.fromEntries(
  slugs.filter((k) => out[k].length).map((k) => [k, out[k].reverse()]),
);
writeFileSync(resolve(root, 'src/data/chart-versions.json'), JSON.stringify(sorted) + '\n');
const n = Object.values(sorted).reduce((a, l) => a + l.length, 0);
console.log(`chart-versions.json: ${Object.keys(sorted).length} charts, ${n} versions (${dropped} never published, left out)`);

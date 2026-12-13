// gen-chart-versions.mjs, regenerate src/data/chart-versions.json: for every chart, each version
// its Chart.yaml carried on the charts repo's main branch, with the appVersion it deployed and the
// commit date, newest first. This answers "which app does chart version X install" for past
// releases too (decision 2026-12-13, _plan-artifacts/chart-versioning-proposal.md, option F).
// Reads git history locally, no API calls. A version on main normally released; a failed release
// can leave one that never reached GHCR, so the API labels the source.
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

const sorted = Object.fromEntries(
  Object.keys(out).sort().map((k) => [k, out[k].reverse()]),
);
writeFileSync(resolve(root, 'src/data/chart-versions.json'), JSON.stringify(sorted) + '\n');
const n = Object.values(sorted).reduce((a, l) => a + l.length, 0);
console.log(`chart-versions.json: ${Object.keys(sorted).length} charts, ${n} versions`);

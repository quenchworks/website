// Writes src/data/dockerfiles/<slug>/<version>.dockerfile, one per published version of each base image.
// The text comes from the build guide for that language, or from src/data/dockerfile-templates/<slug>.dockerfile
// where there is no guide. Both are built and run by scripts/check-dockerfiles.mjs. In a template VER is the page's
// own version, jre:SAME the JRE of the same Java line, and other tags name a line (see catalog-refs.mjs).
// Run after sync-catalog (it reads src/data/images.json):  node scripts/gen-dockerfiles.mjs

import { readFileSync, writeFileSync, readdirSync, rmSync, mkdirSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolveRefs } from '../src/data/catalog-refs.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const dfDir = resolve(root, 'src/data/dockerfiles');
const images = JSON.parse(readFileSync(resolve(root, 'src/data/images.json'), 'utf8'));

function cmp(a, b) {
  const pa = a.split('.'), pb = b.split('.');
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const na = pa[i] === undefined ? -Infinity : Number(pa[i]);
    const nb = pb[i] === undefined ? -Infinity : Number(pb[i]);
    const an = Number.isNaN(na) ? null : na, bn = Number.isNaN(nb) ? null : nb;
    if (an === null && bn === null) { if (pa[i] === pb[i]) continue; return pa[i] < pb[i] ? 1 : -1; }
    if (an === null) return 1; if (bn === null) return -1; if (an !== bn) return bn - an;
  }
  return 0;
}
// Canonical published versions for a slug: real (digit-led) full-version leaves,
// newest first; alias tags (e.g. "21" when "21.0.11" exists) dropped.
function canon(slug) {
  const all = images.find((i) => i.slug === slug)?.versions ?? [];
  const vs = all.filter((v) => /^\d/.test(v.version));
  const tags = vs.map((v) => v.version);
  return vs.filter((v) => !tags.some((t) => t !== v.version && t.startsWith(v.version + '.')))
    .map((v) => v.version).sort(cmp);
}
// page -> [guide, which Dockerfile in it]
const GUIDE = {
  pnpm: ['node', 0], node: ['node', 1], yarn: ['node', 2],
  python: ['python', 0], uv: ['python', 1], poetry: ['python', 2],
  go: ['go', 0], static: ['go', 0],
  maven: ['java', 0], jre: ['java', 0], gradle: ['java', 1],
  dotnet: ['dotnet', 0], aspnet: ['dotnet', 0], 'dotnet-runtime': ['dotnet', 1],
};
const DOTNET = ['dotnet', 'aspnet', 'dotnet-runtime'];
const line = (v) => v.split('.')[0];
const template = (slug, ver) => {
  // the Node guide covers Yarn 1; Yarn 2 and later has other flags and its own template
  if (!GUIDE[slug] || (slug === 'yarn' && line(ver) !== '1')) return readFileSync(resolve(root, `src/data/dockerfile-templates/${slug}.dockerfile`), 'utf8');
  const [guide, i] = GUIDE[slug];
  return [...readFileSync(resolve(root, `src/content/docs/build-${guide}.mdx`), 'utf8').matchAll(/```dockerfile\n([\s\S]*?)```/g)][i][1];
};
// The page's own image gets the page's version; the .NET images move together.
const render = (slug, ver) => resolveRefs(template(slug, ver)
  .replace(/(images\/([a-z0-9-]+)):(\S+)/g, (m, p, img) => {
    if (img === slug) return `${p}:${ver}`;
    if (DOTNET.includes(slug) && DOTNET.includes(img)) return `${p}:${canon(img).find((v) => line(v) === line(ver)) ?? line(ver)}`;
    return m;
  })
  .replace('perl:LINE', `perl:${ver.split('.').slice(0, 2).join('.')}`)
  .replace('jre:SAME', `jre:${line(ver)}`));

let n = 0;
for (const slug of new Set([...Object.keys(GUIDE), ...readdirSync(resolve(root, 'src/data/dockerfile-templates')).map((f) => f.replace('.dockerfile', ''))])) {
  const dir = resolve(dfDir, slug);
  mkdirSync(dir, { recursive: true });
  for (const f of readdirSync(dir)) rmSync(resolve(dir, f));
  const versions = canon(slug);
  for (const ver of versions) writeFileSync(resolve(dir, `${ver}.dockerfile`), render(slug, ver));
  console.log(`  ${slug}: ${versions.join(', ')}`);
  n++;
}
console.log(`regenerated ${n} runtime dockerfiles`);

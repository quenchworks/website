// check-chart-installs.mjs, does the command on each chart page work? Pulls every published chart at the version the
// site shows and renders it with `helm template`: with no values, with each "set this first" value, and with somebody
// else's image. ChartDetail.astro shows only what rendered. Results are kept per chart version, so a sync renders only
// what changed. Usage: node scripts/check-chart-installs.mjs [--all] [slug…]
import { execFile } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { promisify } from 'node:util';

const run = promisify(execFile);
const OUT = 'src/data/chart-installs.json';
const read = (f) => { try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return {}; } };
const charts = read('src/data/charts.json').filter((c) => c.chartVersion);
const values = read('src/data/chart-values.json');
const old = read(OUT);
const args = process.argv.slice(2);
const only = args.filter((a) => !a.startsWith('-'));
const work = mkdtempSync(join(tmpdir(), 'qw-charts-'));
const MINE = 'registry.example.com/team/app';
const DIGEST = `sha256:${'a'.repeat(64)}`;

const template = async (tgz, sets = [], file) => {
  try {
    const { stdout } = await run('helm', ['template', 'my-app', tgz, ...(file ? ['-f', file] : []), ...sets.flatMap((s) => ['--set', s])], { maxBuffer: 1 << 28 });
    return { yaml: stdout };
  } catch (e) {
    return { error: String(e.stderr || e.message) };
  }
};
/** What the chart itself says: the text of its `fail` or `required` without helm's wrapping, or the keys its schema wants. */
const reason = (error) => {
  const schema = new Set([...error.matchAll(/^- at '\/([^']+)':/gm)].map(([, at]) => at.replaceAll('/', '.')));
  if (schema.size) return { keys: [...schema] };
  const last = error.trim().split('\n').filter((l) => !/^(Use --debug|level=|WARNING|Pulled|Digest)/.test(l)).join(' ');
  return { says: last.replace(/^.*(?:error calling (?:fail|include|required)|execution error at \([^)]*\)): /s, '').replace(/^Error: /, '').trim() };
};

async function check(c) {
  const dir = mkdtempSync(join(work, 'c-'));
  try {
    await run('helm', ['pull', c.chartRef, '--version', c.chartVersion, '-d', dir]);
    const tgz = join(dir, `${c.slug}-${c.chartVersion}.tgz`);
    const has = (k) => (values[c.slug] ?? []).some(([key]) => key === k);
    const plain = await template(tgz);
    const res = { version: c.chartVersion };
    if (plain.error) res.needs = reason(plain.error);
    // the two things nearly everybody sets first: shown only when they render and change something
    const size = ['primary.persistence.size', 'persistence.size'].find(has);
    const first = [has('auth.password') && 'auth.password=change-me-please', size && `${size}=21Gi`].filter(Boolean);
    const sets = [];
    if (!plain.error) for (const s of first) { const r = await template(tgz, [s]); if (r.yaml && (s.startsWith('auth') || r.yaml.includes('21Gi'))) sets.push(s.split('=')[0]); }
    if (sets.length) res.sets = sets;
    if (has('image.repository')) {
      // a chart that needs a value first is rendered with the values its own CI installs it with
      const ci = `../charts/quench/${c.slug}/ci/default-values.yaml`;
      const file = plain.error && existsSync(ci) ? ci : undefined;
      const byDigest = await template(tgz, [`image.repository=${MINE}`, `image.digest=${DIGEST}`], file);
      const byTag = await template(tgz, [`image.repository=${MINE}`, 'image.tag=1.2.3', 'image.digest='], file);
      const own = [byDigest.yaml?.includes(`${MINE}@${DIGEST}`) && 'digest', byTag.yaml?.includes(`${MINE}:1.2.3`) && 'tag'].filter(Boolean);
      if (own.length) res.own = own;
    }
    return res;
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const todo = charts.filter((c) => (only.length ? only.includes(c.slug) : args.includes('--all') || old[c.slug]?.version !== c.chartVersion));
const out = Object.fromEntries(charts.filter((c) => old[c.slug]).map((c) => [c.slug, old[c.slug]]));
let failed = 0;
const queue = [...todo];
await Promise.all(Array.from({ length: 6 }, async () => {
  for (let c; (c = queue.shift()); ) {
    try { out[c.slug] = await check(c); } catch (e) { failed++; console.warn(`! ${c.slug} ${c.chartVersion}: ${String(e.stderr || e.message).trim().split('\n').at(-1)}`); }
  }
}));
rmSync(work, { recursive: true, force: true });
writeFileSync(OUT, JSON.stringify(Object.fromEntries(Object.keys(out).sort().map((k) => [k, out[k]])), null, 1) + '\n');
const all = Object.values(out);
console.log(`chart installs: ${todo.length} rendered, ${failed} not pulled; ${all.filter((r) => r.needs).length} of ${all.length} need a value first`);

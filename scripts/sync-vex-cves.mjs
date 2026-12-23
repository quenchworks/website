#!/usr/bin/env node
// What each CVE in our VEX files is, and each open one whose title the scan cut short: title, description, CVSS v3 vector, from OSV (osv.dev). A ruled-out CVE is not in
// the nightly scan, so security.json cannot say. Only IDs we do not have yet are fetched; an ID OSV does not know stays out.
//   node scripts/sync-vex-cves.mjs [--all]
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { plain } from '../src/lib/plain.mjs';

const at = (f) => fileURLToPath(new URL(`../src/data/${f}`, import.meta.url));
const OUT = at('vex-cves.json');
const have = existsSync(OUT) && !process.argv.includes('--all') ? JSON.parse(readFileSync(OUT, 'utf8')) : {};
const ids = new Map(); // id -> { aliases, purls }
for (const { doc } of JSON.parse(readFileSync(at('vex.json'), 'utf8')))
  for (const s of doc.statements ?? []) {
    const e = ids.get(s.vulnerability.name) ?? { aliases: new Set(s.vulnerability.aliases ?? []), purls: new Set() };
    s.products.forEach((p) => e.purls.add(p['@id'].split('?')[0]));
    ids.set(s.vulnerability.name, e);
  }

for (const rec of Object.values(JSON.parse(readFileSync(at('security.json'), 'utf8'))))
  for (const c of rec.cves ?? []) if (/(\.\.\.|…)$/.test(c.title ?? '') && !ids.has(c.id)) ids.set(c.id, { aliases: new Set(), purls: new Set() });

/** CVSS v3.x base score, from the formula in the specification. */
export function score(vector) {
  const m = Object.fromEntries(vector.split('/').slice(1).map((p) => p.split(':')));
  const cia = { H: 0.56, L: 0.22, N: 0 };
  const wide = m.S === 'C';
  const iss = 1 - (1 - cia[m.C]) * (1 - cia[m.I]) * (1 - cia[m.A]);
  const impact = wide ? 7.52 * (iss - 0.029) - 3.25 * (iss - 0.02) ** 15 : 6.42 * iss;
  const exploit = 8.22 * { N: 0.85, A: 0.62, L: 0.55, P: 0.2 }[m.AV] * { L: 0.77, H: 0.44 }[m.AC] * { N: 0.85, L: wide ? 0.68 : 0.62, H: wide ? 0.5 : 0.27 }[m.PR] * { N: 0.85, R: 0.62 }[m.UI];
  if (!(impact > 0)) return 0;
  const x = Math.round(Math.min(wide ? 1.08 * (impact + exploit) : impact + exploit, 10) * 100000);
  return (x % 10000 === 0 ? x / 10000 : Math.floor(x / 10000) + 1) / 10;
}
if (score('CVSS:3.1/AV:L/AC:L/PR:L/UI:N/S:U/C:H/I:H/A:H') !== 7.8 || score('CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:C/C:H/I:H/A:H') !== 10) throw new Error('CVSS formula is wrong');

const ask = (path, body) => fetch(`https://api.osv.dev/v1/${path}`, { ...(body && { method: 'POST', body: JSON.stringify(body) }), signal: AbortSignal.timeout(20000) })
  .then((r) => r.json()).catch(() => null);
async function find(id, { aliases, purls }) {
  const tries = [id, ...aliases];
  for (const x of tries) {
    const v = await ask(`vulns/${x}`);
    if (v?.summary && v.details) return v;
    // "not found, but the following aliases were: GO-2026-7038"
    if (x === id) tries.push(...(v?.message?.match(/\b(?:GO|GHSA|PYSEC|RUSTSEC)-[\w-]+/g) ?? []));
  }
  let thin = null;
  for (const purl of purls) {
    const r = await ask('query', { package: { purl } });
    const v = r?.vulns?.find((x) => x.id === id || x.aliases?.includes(id));
    if (v?.summary) return v;
    thin ??= v;
  }
  thin ??= await ask(`vulns/${id}`);
  if (thin?.details || !id.startsWith('CVE-')) return thin;
  const [g] = await fetch(`https://api.github.com/advisories?cve_id=${id}`, { signal: AbortSignal.timeout(20000) }).then((r) => (r.ok ? r.json() : [])).catch(() => []);
  return g && { id: g.ghsa_id, summary: g.type === 'unreviewed' ? null : g.summary, details: g.description, modified: g.updated_at, page: g.html_url, severity: g.cvss_severities?.cvss_v3?.vector_string ? [{ type: 'CVSS_V3', score: g.cvss_severities.cvss_v3.vector_string }] : [], source: 'github.com' };
}
const todo = [...ids].filter(([id]) => !have[id]);
let found = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  for (let next; (next = todo.pop()); ) {
    const [id, e] = next;
    const v = await find(id, e);
    if (!v?.details && !v?.summary) continue;
    const vector = v.severity?.find((s) => s.type === 'CVSS_V3')?.score;
    have[id] = { title: v.summary?.replace(/`/g, '') ?? null, desc: v.details ? plain(v.details) : null, url: v.page ?? `https://osv.dev/vulnerability/${v.id}`, modified: v.modified?.slice(0, 10) ?? null, cvss: vector ? { source: v.source ?? 'osv.dev', vector, score: score(vector) } : null };
    found++;
  }
}));
const out = Object.fromEntries(Object.entries(have).filter(([id]) => ids.has(id)).sort(([a], [b]) => a.localeCompare(b)));
writeFileSync(OUT, `${JSON.stringify(out, null, 1)}\n`);
console.log(`vex-cves: ${found} fetched, ${Object.keys(out).length} of ${ids.size} CVEs described`);

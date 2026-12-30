// Advisories that Packagist lists for the Composer packages in an image and Trivy does not know: Trivy reads GitHub's
// reviewed list, and a project can publish an advisory that only its own repository and Packagist carry. On 2026-12-30
// 49 of 75 PHP images had at least one, a critical one in Livewire among them (quenchworks/images#364).
// The findings have the shape of Trivy's own, so scan-images.mjs counts and shows them the same way.
const UA = { headers: { 'User-Agent': 'quenchworks-security-scan' } };

/** A version as something that sorts, or null for a branch such as dev-main. */
export function key(v) {
  const m = /^v?(\d+(?:\.\d+)*)(?:[-.]?(alpha|beta|rc|patch|pl|p)\.?(\d*))?/i.exec(v);
  if (!m) return null;
  const n = m[1].split('.').map(Number);
  while (n.length < 5) n.push(0);
  return [...n, { alpha: -3, beta: -2, rc: -1, undefined: 0 }[m[2]?.toLowerCase()] ?? 1, Number(m[3] || 0)];
}
export const cmp = (a, b) => { for (let i = 0; i < 7; i++) if (a[i] !== b[i]) return a[i] - b[i]; return 0; };

/** Is this version in a range such as ">=3.0.0,<=3.0.59|>=4.0.0,<4.0.5"? */
export function affected(k, spec) {
  const test = { '>=': (d) => d >= 0, '<=': (d) => d <= 0, '<': (d) => d < 0, '>': (d) => d > 0, '!=': (d) => d !== 0, '=': (d) => d === 0, '==': (d) => d === 0 };
  return spec.split(/\|\|?/).some((alt) =>
    [...alt.matchAll(/(>=|<=|!=|==|<|>|=)?\s*(v?\d[^\s,|]*)/g)].every(([, op, v]) => test[op || '='](cmp(k, key(v)))));
}

// three tries, then the whole scan stops: yesterday's report is better than one that shows PHP images as clean
async function get(url) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { ...UA, signal: AbortSignal.timeout(60_000) });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (err) {
      if (i === 3) { console.error(`::error::Packagist did not answer (${err.message}): ${url.slice(0, 120)}`); process.exit(1); }
      await new Promise((ok) => setTimeout(ok, i * 5000));
    }
  }
}

const known = new Map(); // package -> promise of its advisories
function advisories(names) {
  const ask = names.filter((n) => !known.has(n));
  for (let i = 0; i < ask.length; i += 80) {
    const part = ask.slice(i, i + 80);
    const q = get(`https://packagist.org/api/security-advisories/?${new URLSearchParams(part.map((n) => ['packages[]', n]))}`);
    for (const n of part) known.set(n, q.then((j) => j.advisories?.[n] ?? []));
  }
  return Promise.all(names.map(async (n) => [n, await known.get(n)]));
}
const released = new Map(); // package -> promise of its stable versions, oldest first
function versions(name) {
  if (!released.has(name)) released.set(name, get(`https://repo.packagist.org/p2/${name}.json`).then((j) =>
    j.packages[name].map((p) => ({ v: p.version, k: key(p.version) })).filter((x) => x.k && x.k[5] >= 0).sort((a, b) => cmp(a.k, b.k))));
  return released.get(name);
}

/** Adds Packagist's findings to a Trivy report (made with --list-all-pkgs). `vexed` holds the ids that a VEX file rules out. */
export async function addPackagist(report, vexed = new Set()) {
  for (const r of report.Results || []) {
    if (!/^composer/.test(r.Type || '') || !r.Packages?.length) continue;
    const seen = new Set((r.Vulnerabilities || []).flatMap((v) => [v.VulnerabilityID, ...(v.VendorIDs || [])].map((id) => `${v.PkgName} ${id}`)));
    const list = new Map(await advisories([...new Set(r.Packages.map((p) => p.Name))]));
    for (const p of r.Packages) {
      const k = key(p.Version || '');
      if (!k) continue; // a branch has no place in a range
      for (const a of list.get(p.Name)) {
        const ids = [a.cve, ...a.sources.map((s) => s.remoteId), a.advisoryId].filter(Boolean);
        if (!affected(k, a.affectedVersions) || ids.some((id) => seen.has(`${p.Name} ${id}`) || vexed.has(id))) continue;
        const fix = (await versions(p.Name)).find((x) => cmp(x.k, k) > 0 && !affected(x.k, a.affectedVersions));
        (r.Vulnerabilities ||= []).push({
          VulnerabilityID: a.cve || ids.find((id) => /^GHSA-/.test(id)) || a.advisoryId,
          Severity: (a.severity || 'unknown').toUpperCase(),
          PkgName: p.Name, InstalledVersion: p.Version, FixedVersion: fix?.v,
          Title: a.title, PrimaryURL: a.link, LastModifiedDate: a.reportedAt,
        });
      }
    }
  }
  return report;
}

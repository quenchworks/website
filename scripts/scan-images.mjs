#!/usr/bin/env node
// Scan every catalog image with Trivy and write src/data/security.json.
//
// Self-contained and independent of ArtifactHub: it reads the image ref + EVERY
// published version's digest from src/data/images.json (which qw gen-catalog keeps
// aligned to each app's build.conf VERSIONS, no registry major-alias tags), and runs
// Trivy against each exact digest. Scanning by digest (not tag) pins the result to
// precisely the artifact we ship.
//
// Per version: severity breakdown, a `fixable` count (CVEs with a FixedVersion, what
// our 0-CVE gate and a rebuild would clear), a letter `grade`, a numeric `score`, and
// `cves[]`, the deduped per-CVE detail (id/severity/pkg/installed/fixed/title/url/targets)
// the detail pages render in their full-report table.
// Each image's top-level summary mirrors its LATEST version, which is what a card or
// badge shows and what a new deployment gets, plus a `versions` array with the per-tag
// detail. This header used to say WORST version; the code has always taken the latest
// (see the sort near the bottom), so the header was the wrong half of the pair.
//
// The gap that wording papered over is real: on 2026-09-20 grafana's top-level read 17
// fixable from 13.1.4 while its own `versions` array carried 12.3.7 at 81 fixable with a
// CRITICAL. A card reading only the top level understates a blocked app, because a
// blocked app never rebuilds and its older tags keep drifting. Read `versions` before
// concluding an image is in good shape.
//
// Scans run concurrently (CONCURRENCY workers) so ~400 image-versions finish in minutes,
// not hours. Run `trivy image --download-db-only` once before this to avoid a DB race.
//
// Trivy does not list every advisory of a Composer package, so packagist.mjs adds what Packagist knows.
//
// Usage:
//   node scripts/scan-images.mjs              # all images (the nightly job)
//   node scripts/scan-images.mjs neo4j redis  # a subset, merged into existing
import assert from 'node:assert/strict';
import { readShards, writeShards, writeMerged } from './merge-security.mjs';
import { addPackagist, affected, cmp, key } from './packagist.mjs';
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';

const execFileP = promisify(execFile);
const ROOT = new URL('..', import.meta.url).pathname;
const images = JSON.parse(readFileSync(ROOT + 'src/data/images.json', 'utf8'));
const only = process.argv.slice(2);
const CONCURRENCY = Number(process.env.SCAN_CONCURRENCY || 6);

const SEV = ['critical', 'high', 'medium', 'low', 'unknown'];
const SEV_RANK = { CRITICAL: 0, HIGH: 1, MEDIUM: 2, LOW: 3, UNKNOWN: 4 };
const TARGETS_CAP = 8; // keep the JSON payload sane for CVEs found in dozens of jars

function gradeOf(c) {
  if (c.total === 0) return 'A+';
  if (c.critical) return 'F';
  if (c.high) return 'D';
  if (c.medium) return 'C';
  if (c.low) return 'B';
  // Only UNKNOWN severity left. UNKNOWN means the advisory carries no CVSS yet -- it is
  // not a quiet LOW, and it is not evidence of anything exploitable. Grading it B put
  // "we don't know" in the same bucket as a real known-severity CVE, which overstated
  // the risk. It gets its own grade (A, coloured differently from A+) until a severity
  // actually lands.
  return 'A';
}
function scoreOf(c) {
  const w = c.critical * 25 + c.high * 10 + c.medium * 4 + c.unknown * 2 + c.low * 1 + c.fixable * 5;
  return Math.max(0, 100 - w);
}

// Turn one Trivy JSON report into { counts, per-CVE rows }.
//
// COUNTS stay raw: every finding is counted exactly once, in the same place it always
// was, so total/fixable/grade/score never move.
//
// ROWS are DEDUPED by `id|pkg|installed`: the same CVE routinely repeats across dozens
// of targets (one bundled jar CVE x every jar that ships it, opensearch reports ~49
// findings that are a handful of real CVEs), and a 49-row table of the same ID is noise.
// Duplicates merge into one row whose `targets` is the union (capped, with `targetsMore`).
// Sorted severity-first, then fixable-first, then id, worst + actionable at the top.
// CVSS v3 from Trivy's per-source map: NVD first (what ArtifactHub shows), else the vendor's.
function cvssOf(map) {
  if (!map) return null;
  for (const src of ['nvd', 'ghsa', 'redhat', ...Object.keys(map)]) {
    const m = map[src];
    if (m?.V3Vector) return { source: src, vector: m.V3Vector, score: m.V3Score ?? null };
  }
  return null;
}

function parseReport(data) {
  const c = { critical: 0, high: 0, medium: 0, low: 0, unknown: 0, fixable: 0 };
  const rows = new Map();
  // One CVE counts once per image, at its worst severity, however many files carry the package (until 2026-12-23 every
  // finding counted, so a CVE in the Go library of three binaries showed as three).
  const ids = new Map();
  for (const r of data.Results || []) {
    for (const v of r.Vulnerabilities || []) {
      const s = (v.Severity || 'UNKNOWN').toLowerCase();
      const seen = ids.get(v.VulnerabilityID);
      ids.set(v.VulnerabilityID, { sev: seen && SEV.indexOf(seen.sev) <= SEV.indexOf(s) ? seen.sev : (s in c ? s : 'unknown'), fixable: Boolean(seen?.fixable || v.FixedVersion) });

      const installed = v.InstalledVersion ?? null;
      const key = `${v.VulnerabilityID}|${v.PkgName}|${installed}`;
      let row = rows.get(key);
      if (!row) {
        rows.set(key, row = {
          id: v.VulnerabilityID,
          severity: (v.Severity || 'UNKNOWN').toUpperCase(),
          pkg: v.PkgName,
          installed,
          fixed: v.FixedVersion ?? null, // null => nothing to rebuild into yet
          title: v.Title ?? v.Description?.slice(0, 160) ?? null,
          url: v.PrimaryURL ?? (v.References || []).find((u) => /^https?:\/\//.test(u)) ?? null,
          // The expanded row (ArtifactHub-style): full text, CVSS v3 and when the advisory last changed.
          desc: v.Description ? (v.Description.length > 1000 ? v.Description.slice(0, 1000).trimEnd() + '…' : v.Description) : null,
          cvss: cvssOf(v.CVSS),
          modified: v.LastModifiedDate?.slice(0, 10) ?? null,
          targets: [],
        });
      }
      if (r.Target && !row.targets.includes(r.Target)) row.targets.push(r.Target);
    }
  }
  for (const { sev, fixable } of ids.values()) { c[sev]++; if (fixable) c.fixable++; }
  c.total = c.critical + c.high + c.medium + c.low + c.unknown;

  const cves = [...rows.values()].sort((a, b) =>
    (SEV_RANK[a.severity] ?? 9) - (SEV_RANK[b.severity] ?? 9) ||
    Number(!a.fixed) - Number(!b.fixed) ||
    (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  for (const row of cves) {
    if (row.targets.length > TARGETS_CAP) {
      row.targetsMore = row.targets.length - TARGETS_CAP;
      row.targets.length = TARGETS_CAP;
    }
  }
  return { ...c, cves };
}

// VEX files live in the images repo, one per app, and the build gate already
// applies them. Without them here the public feed reports findings the project
// has already shown do not apply: kgateway's five istio advisories are the
// standing example, where Go must use a v0.0.0-<date>-<sha> pseudo-version
// because istio tags releases without a `v`, and Trivy sorts that below every
// 2019-2022 fixed version. The workflow drops the files into VEX_DIR; when one
// is absent the scan is unchanged.
const VEX_DIR = process.env.VEX_DIR || '';
function vexArgs(slug) {
  if (!VEX_DIR) return [];
  const f = `${VEX_DIR}/${slug}.openvex.json`;
  return existsSync(f) ? ['--vex', f] : [];
}
/** The ids that the app's VEX file rules out, for the findings Trivy does not filter itself. */
function vexedIds(slug) {
  const [, f] = vexArgs(slug);
  if (!f) return new Set();
  return new Set(JSON.parse(readFileSync(f, 'utf8')).statements.filter((x) => ['not_affected', 'fixed'].includes(x.status))
    .flatMap((x) => [x.vulnerability.name, ...(x.vulnerability.aliases ?? [])]));
}

async function scanOnce(ref, slug) {
  // --cache-backend memory: keep the per-scan analysis cache in memory so parallel
  //   trivy processes don't fight over the on-disk fanal bolt lock.
  // --skip-db-update: the vuln DB is pre-downloaded once (shared, read-only) by the workflow.
  // --detection-priority comprehensive: REQUIRED to match the build gate. In the default
  //   "precise" mode Trivy drops language files owned by an OS package, so the app's own
  //   Go/Rust binary is skipped and only OS-package CVEs surface -- security.json would
  //   under-report. Comprehensive keeps the gobinary/language analyzers so the published
  //   grade reflects the true dep state.
  const { stdout } = await execFileP(
    'trivy',
    ['image', '--quiet', '--format', 'json', '--scanners', 'vuln',
     '--detection-priority', 'comprehensive',
     '--skip-db-update', '--cache-backend', 'memory', '--list-all-pkgs',
     '--severity', 'CRITICAL,HIGH,MEDIUM,LOW,UNKNOWN', ...vexArgs(slug), ref],
    { maxBuffer: 512 * 1024 * 1024, timeout: 300_000 },
  );
  return parseReport(await addPackagist(JSON.parse(stdout), vexedIds(slug)));
}

function summarize(version, image, c, digest) {
  const e = { version, tag: `${image}:${version}`, digest };
  for (const s of SEV) e[s] = c[s];
  e.total = c.total; e.fixable = c.fixable; e.grade = gradeOf(c); e.score = scoreOf(c);
  e.cves = c.cves ?? [];
  return e;
}

// `node scripts/scan-images.mjs --selftest`, checks parseReport (a CVE counts once,
// rows dedupe/sort/cap) without pulling a single image. Runs in ms; no Trivy needed.
if (only[0] === '--selftest') {
  const dupe = (target) => ({
    Target: target,
    Vulnerabilities: [{ VulnerabilityID: 'CVE-2', Severity: 'HIGH', PkgName: 'p', InstalledVersion: '1', FixedVersion: '2', Title: 't2', PrimaryURL: 'https://u2' }],
  });
  const got = parseReport({
    Results: [
      { Target: 'a.jar', Vulnerabilities: [
        { VulnerabilityID: 'CVE-1', Severity: 'CRITICAL', PkgName: 'q', InstalledVersion: '1', Description: 'd'.repeat(1200), References: ['ftp://nope', 'https://ref'],
          LastModifiedDate: '2026-06-01T10:00:00Z', CVSS: { ghsa: { V3Vector: 'CVSS:3.1/AV:L/AC:H/PR:L/UI:R/S:U/C:L/I:L/A:N', V3Score: 3.9 }, nvd: { V3Vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', V3Score: 9.8 } } },
        { VulnerabilityID: 'CVE-0', Severity: 'HIGH', PkgName: 'p', InstalledVersion: '1', Title: 't0' }, // no FixedVersion
      ] },
      ...Array.from({ length: 10 }, (_, i) => dupe(`t${i}.jar`)), // same CVE in 10 targets
    ],
  });
  assert.equal(got.total, 3, 'one CVE counts once, not once per target');
  assert.equal(got.critical, 1);
  assert.equal(got.high, 2);
  assert.equal(got.fixable, 1, 'fixable counts CVEs');
  assert.deepEqual(got.cves.map((r) => r.id), ['CVE-1', 'CVE-2', 'CVE-0'], 'severity, then fixable-first, then id');
  assert.equal(got.cves.length, 3, 'deduped by id|pkg|installed');
  assert.equal(got.cves[2].fixed, null, 'no FixedVersion => null');
  assert.equal(got.cves[0].url, 'https://ref', 'falls back to the first http(s) reference');
  assert.equal(got.cves[0].title.length, 160, 'description truncated to 160');
  assert.ok(got.cves[0].desc.length === 1001 && got.cves[0].desc.endsWith('…'), 'description capped at 1000 and marked as cut');
  assert.deepEqual(got.cves[0].cvss, { source: 'nvd', vector: 'CVSS:3.1/AV:N/AC:L/PR:N/UI:N/S:U/C:H/I:H/A:H', score: 9.8 }, 'NVD vector preferred');
  assert.equal(got.cves[0].modified, '2026-06-01');
  assert.equal(got.cves[2].cvss, null, 'no CVSS => null');
  assert.equal(got.cves[1].targets.length, TARGETS_CAP, 'targets capped');
  assert.equal(got.cves[1].targetsMore, 2, 'and the remainder counted');
  assert.ok(affected(key('4.0.4'), '>=3.0.0,<=3.0.59|>=4.0.0,<=4.0.4'), 'the second range counts');
  assert.ok(!affected(key('v4.4.14'), '>=4.3.2,<4.4.14') && affected(key('v4.4.13'), '>=4.3.2,<4.4.14'), 'the fixed version is out');
  assert.ok(affected(key('2.0.0-beta1'), '<2.0.0') && key('dev-main') === null && cmp(key('2.13.10'), key('2.13.9')) > 0);
  console.error('selftest OK');
  process.exit(0);
}

// flat task list: one entry per (image, version)
const tasks = [];
const seenDigests = new Set();
for (const e of images) {
  if (only.length && !only.includes(e.slug)) continue;
  for (const v of e.versions || []) {
    if (v.digest) {
      tasks.push({ slug: e.slug, image: e.image, version: v.version, digest: v.digest });
      seenDigests.add(v.digest);
    }
  }
}

// ALSO scan every digest a published chart pins, even if images.json does not list it.
//
// This closes a real blind spot, found 2026-08-27. images.json comes from
// catalog.lock.yaml, and an image leaves that lock in two ordinary ways: `status:
// blocked` in catalog.yaml delists it, and bumping build.conf VERSIONS orphans the
// previously published tags. Either way the scanner had nothing to scan and the app
// silently vanished from the board -- while shipped charts kept pinning its digest.
// grafana was exactly this: four SHIPPED stack charts pinned grafana 13.1.0 carrying
// 1 CRITICAL and 17 HIGH, reported nowhere, because grafana is delisted. "Not scanned"
// was reading as "clean".
//
// A digest someone can actually pull by installing our chart must always be scanned.
// These are keyed by `chart:<slug>` so they never overwrite a catalog entry.
const chartsPath = ROOT + 'src/data/charts.json';
let chartTasks = 0;
try {
  const chartsRaw = JSON.parse(readFileSync(chartsPath, 'utf8'));
  const charts = Array.isArray(chartsRaw) ? chartsRaw : (chartsRaw.charts || []);
  for (const c of charts) {
    const refs = [];
    if (c.imageRepository && c.imageDigest) refs.push({ image: c.imageRepository, digest: c.imageDigest });
    for (const i of c.images || []) {
      // entries look like "name: x" / "image: ghcr.io/...@sha256:..."
      const raw = typeof i === 'string' ? i : (i.image || '');
      const m = /^(\S+)@(sha256:[0-9a-f]{64})$/.exec(raw);
      // a pin can carry a tag too (repo:0.75.0@sha256:...): the slug, and the
      // published file names built from it, must not contain the ":"
      if (m) refs.push({ image: m[1].replace(/:[^/]*$/, ''), digest: m[2] });
    }
    for (const r of refs) {
      if (seenDigests.has(r.digest)) continue;      // already covered by the catalog
      seenDigests.add(r.digest);
      const slug = r.image.split('/').pop();
      if (only.length && !only.includes(slug)) continue;
      // 64-zero digests are the deliberate placeholder a chart carries until its
      // image has a first green publish; pulling one is always MANIFEST_UNKNOWN.
      if (/^sha256:0{64}$/.test(r.digest)) continue;
      tasks.push({ slug, image: r.image, version: `chart:${c.slug}`, digest: r.digest, fromChart: c.slug });
      chartTasks++;
    }
  }
  if (chartTasks) console.error(`+${chartTasks} digest(s) pinned by charts but absent from the catalog lock`);
} catch (err) {
  // charts.json is generated; a missing file must not silently shrink the scan.
  console.error(`WARNING: could not read ${chartsPath} (${err.message}); chart-pinned digests NOT scanned`);
}

const perImage = {}; // slug -> [version summaries]
const imageOf = {}; // slug -> image ref, for slugs the catalog lock does not carry
let done = 0, failed = 0;
async function worker(queue) {
  for (const t of queue) {
    let c;
    try { c = await scanOnce(`${t.image}@${t.digest}`, t.slug); }
    catch { try { c = await scanOnce(`${t.image}@${t.digest}`, t.slug); } // one retry
            catch (err) { failed++; const why = String(err.stderr || err.message).trim().split('\n').pop(); console.error(`FAIL ${t.slug} ${t.version}: ${why}`); continue; } }
    (perImage[t.slug] ||= []).push(summarize(t.version, t.image, c, t.digest));
    imageOf[t.slug] ??= t.image;
    done++;
    console.error(`[${done}/${tasks.length}] ${t.slug.padEnd(26)} ${String(t.version).padEnd(14)} total=${c.total} fixable=${c.fixable} grade=${gradeOf(c)}`);
  }
}
// split tasks round-robin across workers
const queues = Array.from({ length: CONCURRENCY }, () => []);
tasks.forEach((t, i) => queues[i % CONCURRENCY].push(t));
await Promise.all(queues.map(worker));

// numeric-aware version compare: vcmp(a,b) > 0 when a is newer than b
function vcmp(a, b) {
  const x = (a.match(/\d+/g) || []).map(Number);
  const y = (b.match(/\d+/g) || []).map(Number);
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] || 0) - (y[i] || 0);
    if (d) return d;
  }
  return 0;
}

const result = {};
for (const [slug, vers] of Object.entries(perImage)) {
  if (!vers.length) continue;
  // A chart may pin an image the catalog lock does not carry (delisted, or
  // published after the last gen-catalog run). Those still get scanned, so fall
  // back to the ref we scanned with instead of dereferencing undefined.
  const e = images.find((x) => x.slug === slug);
  // versions newest-first; the top-level summary mirrors the LATEST version (what a
  // card/badge shows, and what new deployments get). Per-version detail stays in `versions`.
  const sorted = vers.slice().sort((a, b) => vcmp(b.version, a.version));
  const latest = sorted[0];
  result[slug] = { image: e?.image ?? imageOf[slug], ...latest, versions: sorted };
}

// One file per image (src/data/security/<slug>.json): the single file passed GitHub's 100 MB
// limit. security.json is the gitignored merge of them that the site imports.
const prev = readShards();
const merged = only.length ? { ...prev, ...result } : result;
const sorted = Object.fromEntries(Object.keys(merged).sort().map((k) => [k, merged[k]]));
writeShards(sorted);
writeMerged(sorted);

const totalCves = Object.values(sorted).reduce((a, r) => a + (r.total || 0), 0);
const needFix = Object.values(sorted).filter((r) => (r.fixable || 0) > 0).length;
console.error(`\nscanned=${done} versions, failed=${failed} | security.json: ${Object.keys(sorted).length} images, ${totalCves} worst-case CVEs, ${needFix} need a rebuild`);

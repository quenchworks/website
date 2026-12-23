// Build-time enrichment from the ArtifactHub API. ArtifactHub sends no CORS headers,
// so this runs server-side during `astro build` only -- never in the browser.
// If AH is unreachable, callers fall back to static catalog values so a deploy never breaks.

import securitySnapshot from './security.json';
import chartsJson from './charts.json';
import chartVersions from './chart-versions.json';
import imagesJson from './images.json';
import { compareVersionsDesc } from './versions';

const API = 'https://artifacthub.io/api/v1';
// AH repository slug convention for this org: quench-<app>
const repoOf = (slug: string) => `quench-${slug}`;

// Per-image CVE summary from the committed snapshot (scripts/scan-images.mjs, nightly Trivy scan).
// Used everywhere instead of the rate-limited live call so the build never blanks.
// A stack is an umbrella chart with no image of its own: its grade is the worst of the
// images it deploys, and its counts are their sum. Scanned images only; none scanned = no grade.
const GRADES = ['A+', 'A', 'B', 'C', 'D', 'F'];
const stackImages = new Map<string, string[]>(
  (chartsJson as { slug: string; stack?: boolean; images?: { name: string }[] }[])
    .filter((c) => c.stack && c.images?.length)
    .map((c) => [c.slug, c.images!.map((i) => i.name)]),
);
function stackRecord(name: string): Record<string, any> | undefined {
  const recs = (stackImages.get(name) ?? []).map((i) => (securitySnapshot as Record<string, any>)[i]).filter(Boolean);
  if (!recs.length) return undefined;
  const sum = (k: string) => recs.reduce((n, r) => n + (r[k] ?? 0), 0);
  const worst = recs.reduce((w, r) => (GRADES.indexOf(r.grade) > GRADES.indexOf(w) ? r.grade : w), 'A+');
  return {
    critical: sum('critical'), high: sum('high'), medium: sum('medium'), low: sum('low'), unknown: sum('unknown'),
    total: sum('total'), fixable: sum('fixable'), grade: worst, score: Math.min(...recs.map((r) => r.score ?? 100)),
  };
}

// what each tag points at now: a grade measured on another digest belongs to the build before
const digestOf = new Map((imagesJson as { slug: string; versions?: { version: string; digest?: string }[] }[]).flatMap((i) => (i.versions ?? []).map((v) => [`${i.slug}:${v.version}`, v.digest] as const)));
const isRebuilt = (name: string, rec: Record<string, any>) => {
  const now = digestOf.get(`${name}:${rec.version}`);
  return Boolean(now && rec.digest && now !== rec.digest);
};

function snapshotSecurity(name: string): { security?: SecuritySummary; securityTotal?: number } {
  const rec = (securitySnapshot as Record<string, any>)[name] ?? stackRecord(name);
  if (!rec) return {};
  return {
    security: {
      critical: rec.critical, high: rec.high, medium: rec.medium, low: rec.low, unknown: rec.unknown,
      grade: rec.grade, score: rec.score, fixable: rec.fixable, version: rec.version, rebuilt: isRebuilt(name, rec),
    },
    securityTotal: rec.total,
  };
}

export interface AhFacts {
  version: string;
  appVersion?: string;
  signed: boolean;
  signatures: string[];
  repo: string;
  url: string;
  ts?: number;
  // Live Trivy security summary from ArtifactHub (the search endpoint carries it),
  // so catalog cards can show a real CVE marker instead of a hardcoded claim.
  security?: SecuritySummary;
  securityTotal?: number;
}

// Lightweight: one search call -> map of package name -> basic facts (used by the
// index + cards + hero). Module-cached so the WHOLE build shares ONE request.
// CVE counts come from the committed security.json snapshot (overlaid below), NOT
// this live call -- the build renders pages in parallel and the live call often
// 429s, which would blank the catalog. version/signed are best-effort live.
let searchCache: Promise<Record<string, AhFacts>> | null = null;
export function fetchArtifactHub(): Promise<Record<string, AhFacts>> {
  if (!searchCache) searchCache = fetchArtifactHubUncached();
  return searchCache;
}

async function fetchArtifactHubUncached(): Promise<Record<string, AhFacts>> {
  const out: Record<string, AhFacts> = {};
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      // AH caps limit at 60; that's enough for the live version/signed enrichment
      // (security is overlaid from security.json regardless).
      const res = await fetch(`${API}/packages/search?ts_query_web=quenchworks&kind=0&limit=60`, {
        headers: { accept: 'application/json' },
      });
      if (res.ok) {
        const data = (await res.json()) as { packages?: any[] };
        for (const p of data.packages ?? []) {
          const repo = p.repository?.name ?? '';
          out[p.name] = {
            version: p.version,
            appVersion: p.app_version,
            signed: Boolean(p.signed),
            signatures: p.signatures ?? [],
            repo,
            url: `${API.replace('/api/v1', '')}/packages/helm/${repo}/${p.name}`,
            ts: p.ts,
          };
        }
        break;
      }
    } catch {
      /* retry */
    }
    await new Promise((r) => setTimeout(r, 500 * (attempt + 1)));
  }
  // Overlay the committed CVE snapshot so every package has reliable security data
  // even when the live call was rate-limited or returned a subset.
  for (const name of [...Object.keys(securitySnapshot as Record<string, any>), ...stackImages.keys()]) {
    out[name] = {
      ...(out[name] ?? { signed: true, signatures: [], repo: repoOf(name), url: '', version: '' }),
      ...snapshotSecurity(name),
    };
  }
  return out;
}

export interface SecuritySummary {
  critical: number;
  high: number;
  medium: number;
  low: number;
  unknown: number;
  // From the nightly Trivy scan (scan-images.mjs): the worst version's letter grade
  // (A+ clean → F critical), a 0-100 score, the count of CVEs that have a fix
  // available (a rebuild clears them), and the version that grade reflects.
  grade?: string;
  score?: number;
  fixable?: number;
  version?: string;
  /** The image was rebuilt after this scan, so the numbers describe the build before it. */
  rebuilt?: boolean;
}

export interface AhDetail {
  version?: string;
  appVersion?: string;
  signed: boolean;
  signatures: string[];
  contentUrl?: string;
  chartLicense?: string;
  hasValuesSchema: boolean;
  image?: string; // digest-pinned image the chart deploys
  security?: SecuritySummary;
  securityTotal?: number;
  scannedAt?: number;
  versions: { version: string; ts?: number }[];
  signKeyUrl?: string;
  ts?: number;
  url?: string; // ArtifactHub page
}

// Build-time memo: every detail page (chart base, chart per-version, image,
// runtime) calls fetchPackageDetail for the same slug, and the per-version chart
// route would otherwise fan out one request per chart all at once. Caching the
// in-flight promise per slug collapses that to a single request per slug for the
// whole build, which also avoids ArtifactHub rate-limiting that would drop the
// version history (and leave the switcher pointing at non-existent pages).
const detailCache = new Map<string, Promise<AhDetail | null>>();

// Rich: full per-package endpoint for one chart's detail page.
export function fetchPackageDetail(slug: string): Promise<AhDetail | null> {
  const cached = detailCache.get(slug);
  if (cached) return cached;
  const p = fetchPackageDetailUncached(slug);
  detailCache.set(slug, p);
  return p;
}

// A chart's released versions, newest first, from the committed history (gen-chart-versions.mjs).
// Not from ArtifactHub: it throttles a build this size, and every chart it refused lost its
// version pages for that deploy.
const versionsOf = (slug: string): AhDetail['versions'] =>
  ((chartVersions as Record<string, { version: string; date: string }[]>)[slug] ?? [])
    .map((v) => ({ version: v.version, ts: Date.parse(v.date) / 1000 }))
    .sort((a, b) => compareVersionsDesc(a.version, b.version));

async function fetchPackageDetailUncached(slug: string): Promise<AhDetail | null> {
  const repo = repoOf(slug);
  // Always have the Trivy snapshot ready: some images (e.g. coolify-realtime, a
  // sub-image of the coolify chart) have no chart of their own, so the AH call 404s
  //, but we still know their CVE grade from security.json and must surface it.
  const snap = snapshotSecurity(slug);
  const versions = versionsOf(slug);
  const snapOnly = (): AhDetail | null =>
    snap.securityTotal !== undefined || versions.length
      // No answer from ArtifactHub (404 or a rate limit) is not evidence of an unsigned chart:
      // every chart release cosign-signs, so keep the same default as the listing fallback.
      ? ({ signed: true, signatures: [], versions, ts: versions[0]?.ts, security: snap.security, securityTotal: snap.securityTotal } as unknown as AhDetail)
      : null;
  try {
    const res = await fetch(`${API}/packages/helm/${repo}/${slug}`, {
      headers: { accept: 'application/json' },
    });
    if (!res.ok) return snapOnly();
    const d = (await res.json()) as any;
    const sec: SecuritySummary | undefined = d.security_report_summary
      ? {
          critical: d.security_report_summary.critical ?? 0,
          high: d.security_report_summary.high ?? 0,
          medium: d.security_report_summary.medium ?? 0,
          low: d.security_report_summary.low ?? 0,
          unknown: d.security_report_summary.unknown ?? 0,
        }
      : undefined;
    return {
      version: d.version,
      appVersion: d.app_version,
      signed: Boolean(d.signed),
      signatures: d.signatures ?? [],
      contentUrl: d.content_url,
      chartLicense: d.license,
      hasValuesSchema: Boolean(d.has_values_schema),
      image: (d.containers_images ?? [])[0]?.image,
      // Prefer the committed snapshot (reliable) over the live (rate-limited) summary.
      security: snap.security ?? sec,
      securityTotal: snap.securityTotal ?? (sec ? sec.critical + sec.high + sec.medium + sec.low + sec.unknown : undefined),
      scannedAt: d.security_report_created_at,
      versions,
      signKeyUrl: d.sign_key?.url,
      ts: d.ts,
      url: `${API.replace('/api/v1', '')}/packages/helm/${repo}/${slug}`,
    };
  } catch {
    return snapOnly();
  }
}

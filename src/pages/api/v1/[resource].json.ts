// GET /api/v1/{images,charts,roadmap,updates}.json -> the full collection.
// images/charts carry a live `security` rollup ({critical,high,medium,low,
// unknown,total}) per entry, from the nightly scan (security.json). Counts only: the
// per-CVE detail sits behind `security.href` (/api/v1/security/{slug}.json), since inlining
// it made images.json 129 MB, past Cloudflare's 25 MiB file limit (2026-12-20).
import type { APIRoute } from 'astro';
import { RESOURCES, UPDATES_CHECKED, json, securityHref, type ResourceName } from './_data';
import security from '../../../data/security.json';

export const getStaticPaths = () =>
  Object.keys(RESOURCES).map((resource) => ({ params: { resource } }));

const sec = security as Record<string, Record<string, any>>;

/** The scan record without its per-CVE lists (top level and per version), plus the detail link. */
const counts = (slug: string) => {
  const rec = sec[slug];
  if (!rec) return null;
  const { cves: _drop, versions, ...rest } = rec;
  return { ...rest, versions: (versions ?? []).map(({ cves: _d, ...v }: Record<string, any>) => v), href: securityHref(slug) };
};

export const GET: APIRoute = ({ params }) => {
  const name = params.resource as ResourceName;
  let data: any[] = RESOURCES[name] as any[];
  if (name === 'images' || name === 'charts') {
    data = data.map((e: any) => ({ ...e, security: counts(e.slug) }));
  }
  const checked = name === 'updates' ? { checked: UPDATES_CHECKED } : {};
  return json({ apiVersion: 'v1', resource: name, ...checked, total: data.length, data });
};

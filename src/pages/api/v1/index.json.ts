// GET /api/v1/index.json -> a compact lookup of every image: what it is called, its newest
// version, whether a Helm chart ships it, and its security grade. About 4% of images.json, for
// clients that only need to answer "does QuenchWorks ship X?" (the browser extension, scripts).
// Pages: /images/<slug>, /charts/<slug>.
import type { APIRoute } from 'astro';
import { RESOURCES, SECURITY } from './_data';

const chartSlugs = new Set((RESOURCES.charts as any[]).map((c) => c.slug));

export const GET: APIRoute = () => {
  const data = (RESOURCES.images as any[]).map((e) => ({
    slug: e.slug,
    name: e.name,
    version: e.version,
    chart: chartSlugs.has(e.slug),
    grade: SECURITY[e.slug]?.grade ?? null,
    fixable: SECURITY[e.slug]?.fixable ?? null,
  }));
  return new Response(JSON.stringify({ apiVersion: 'v1', resource: 'index', total: data.length, data }), {
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'cache-control': 'public, max-age=3600',
      'access-control-allow-origin': '*',
    },
  });
};

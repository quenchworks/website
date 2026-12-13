// GET /api/v1/chart-versions.json -> every chart version with the app version it deploys and the
// date it landed, newest first per chart. Built from the charts repo's Chart.yaml history
// (scripts/gen-chart-versions.mjs), so past releases are covered, not only the current one.
import type { APIRoute } from 'astro';
import { json } from './_data';
import versions from '../../../data/chart-versions.json';

export const GET: APIRoute = () =>
  json({
    apiVersion: 'v1',
    resource: 'chart-versions',
    source: "Chart.yaml history on the charts repo's main branch (a failed release can leave a version that never reached GHCR)",
    scheme: 'MAJOR.MINOR follow the app line and breaking chart changes; PATCH is the release date plus a same-day counter (YYYYMMDDNN)',
    charts: versions,
  });

// Copy for components/ApiDocs.astro.
const copy = {
  metaTitle: 'API · QuenchWorks',
  metaDescription: 'The free QuenchWorks JSON API: hardened images, signed charts, the roadmap, and live CVE counts as paginated JSON.',
  T: {
    title: 'JSON API',
    intro: 'A free, read-only JSON API over the catalog. It is prerendered as static JSON (the dataset is small and the site is static), so it is fast, cacheable, and needs no key. Base path /api/v1.',
    collections: 'Collections',
    collectionsDesc: 'Each resource returns its full list under a small envelope.',
    items: 'items',
    pagination: 'Pagination',
    paginationDesc: ({ PER_PAGE }: { PER_PAGE: string | number }) => `Pages are prerendered at ${PER_PAGE} items each, so the page number lives in the path (not a ?page query). Each page carries meta + links.`,
    security: 'Security',
    securityDesc: ({ cveTotal }: { cveTotal: string | number }) => `Live CVE counts from the ArtifactHub Trivy scan of each chart-pinned image digest, refreshed every deploy. The summary gives the catalog total + a severity rollup; every images/charts item also carries a per-item security object (${cveTotal} open CVEs catalog-wide right now).`,
    securityPerImage: 'For what each issue actually is, ask per image: the detail endpoints carry the deduped CVE list (id, severity, package, installed and fixed version, title, advisory URL, affected targets) for the latest version and for every published version. The rollup above stays counts-only and links to them with an href.',
    badges: 'Status badges',
    badgesDesc: 'shields.io endpoint badges, for any README. Live (shields fetches them on render; they refresh each deploy). Style, logo, and colors ship in the endpoint payload, so the for-the-badge look below renders with no extra query params:',
    examples: 'Examples',
    notes: 'Notes',
    tryIt: 'Prefer to test it in the browser? Open the interactive API reference and use “Try it out”.',
    tryItCta: 'Open the API reference →',
    note1: 'Read-only, no auth, CORS-open, cached for an hour.',
    note2: 'Item fields match what the catalog pages show (slug, name, category, tier, license, versions, …).',
    note3: "Server-side filtering via ?query is not offered: static hosting can't read query strings. Filter the collection client-side.",
  },
  resources: {
    images: {
      desc: 'Hardened container images in the catalog.',
    },
    charts: {
      desc: 'Signed Helm charts in the catalog.',
    },
    index: {
      desc: 'A compact lookup of every image: slug, name, newest version, whether a chart ships it, grade and fixable count. About 4% of images.json.',
    },
    roadmap: {
      desc: 'Apps on deck, not yet built.',
    },
    updates: {
      desc: 'The latest daily version check: each app, from and to, and whether it shipped, was held or skipped.',
    },
  },
  securityRoutes: {
    index: {
      desc: 'Discovery index: every scanned image with its grade, totals, and detail href.',
    },
    image: {
      desc: 'One image, full CVE detail, the latest version plus every published version.',
    },
    version: {
      desc: 'One version of one image, with that version’s own CVE list.',
    },
  },
};

export type Copy = typeof copy;
export default copy;

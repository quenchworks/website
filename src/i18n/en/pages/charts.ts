// Copy for the charts/index page.
const copy = {
  pagedTitle: ({ page }: { page: number }) => `Charts · Page ${page} · QuenchWorks`,
  metaTitle: 'Charts · QuenchWorks',
  metaDescription: 'Browse QuenchWorks hardened Helm charts, digest-pinned to CVE-gated images, cosign-signed, ArtifactHub verified publisher.',
};

export type Copy = typeof copy;
export default copy;

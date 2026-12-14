// Copy for the images/index page.
const copy = {
  pagedTitle: ({ page }: { page: number }) => `Images · Page ${page} · QuenchWorks`,
  metaTitle: 'Images · QuenchWorks',
  metaDescription: 'Browse QuenchWorks hardened container images, built from source on Wolfi, cosign-signed, digest-pinned, multi-arch.',
};

export type Copy = typeof copy;
export default copy;

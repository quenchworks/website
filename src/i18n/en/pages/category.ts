// Copy for the per-category image and chart listings.
const copy = {
  images: {
    metaTitle: ({ category }: { category: string }) => `${category} images · QuenchWorks`,
    metaDescription: ({ category }: { category: string }) => `Hardened container images in the ${category} category, cosign-signed and digest-pinned.`,
    heading: ({ category }: { category: string }) => `${category} images`,
    intro: ({ category }: { category: string }) => `Hardened container images in the ${category.toLowerCase()} category. Built on Wolfi from source or from the project's own official release, CVE-gated at build, cosign-signed, and pinned by digest.`,
  },
  charts: {
    metaTitle: ({ category }: { category: string }) => `${category} charts · QuenchWorks`,
    metaDescription: ({ category }: { category: string }) => `Hardened Helm charts in the ${category} category, cosign-signed and digest-pinned.`,
    heading: ({ category }: { category: string }) => `${category} charts`,
    intro: ({ category }: { category: string }) => `Hardened Helm charts in the ${category.toLowerCase()} category. Each deploys our hardened image pinned by its signed digest, with production defaults.`,
  },
};

export type Copy = typeof copy;
export default copy;

// Copy for the per-vendor alternative pages.
const copy = {
  metaTitle: ({ name }: { name: string }) => `QuenchWorks vs ${name} · A free, signed alternative`,
  metaDescription: ({ name }: { name: string }) => `How QuenchWorks compares to ${name} across price, hardening, signing, SBOMs, SLSA provenance, and Helm charts: feature by feature, conservative and verifiable.`,
};

export type Copy = typeof copy;
export default copy;

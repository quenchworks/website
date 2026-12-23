// Copy for the compare page.
const copy = {
  metaTitle: 'QuenchWorks vs the hardened-image providers · Comparison',
  metaDescription: 'A factual, conservative comparison of QuenchWorks against Bitnami, Chainguard, Docker Hardened Images, RapidFort, and Minimus across price, hardening, signing, SBOMs, provenance, and Helm charts.',
  compare: 'Compare',
  quenchworksVsTheHardened2: 'QuenchWorks vs the hardened-image providers',
  hardenedLowCveContainer: "Hardened, low-CVE container images are now a crowded field: Bitnami (Broadcom), Chainguard,\n        Docker Hardened Images, RapidFort, and Minimus all ship signed, minimal images with SBOMs and\n        provenance. The differences are in access and approach. Bitnami moved its catalog to a\n        commercial offering and froze a legacy registry; Chainguard gives a small free set and gates\n        the rest behind a subscription; Docker opened its Hardened Images as free, Apache-2.0 source\n        in late 2025; RapidFort and Minimus are commercial platforms.",
  quenchworksIsFreeWolfi: "QuenchWorks is free, Wolfi-built, and fully public: images, signed charts pinned by digest, and\n        build workflows anyone can read. The table below is conservative on purpose. Where we could not confirm a competitor fact from a\n        primary source, we mark it \"Varies\" or \"Partial\" rather than guess. Verify every claim yourself.",
  whereQuenchworksIsDifferent: 'Where QuenchWorks is different',
  theProvidersAtA: 'The providers at a glance',
  compareWith: 'Compare with',
  featureByFeature: 'Feature by feature',
  capability: 'Capability',
  bitnamiChainguardDockerRapidfort: "Bitnami, Chainguard, Docker, RapidFort, and Minimus are all serious engineering, and this page\n      is not a knock on any of them. Several of them ship excellent free options too. QuenchWorks\n      exists to keep a fully free, fully public, no-account path open, with everything from images to\n      charts to build workflows out in the open. Verify any claim here against each provider's own\n      public sources before you rely on it.",
  twoRelatedProjectsSit: "Two related projects sit slightly outside this table: Google Distroless ships minimal,\n      language-runtime base images (no app catalog or Helm charts), and Red Hat UBI provides\n      redistributable enterprise base images (a base layer rather than ready-to-run app images). Both\n      are worth knowing about, but they solve a different problem than a hardened application catalog.",
  quenchworksIsIndependentAnd: "QuenchWorks is independent and is not affiliated with, endorsed by, or sponsored by Bitnami,\n      Broadcom, Chainguard, Docker, RapidFort, Minimus, Google, or Red Hat. All product names and\n      trademarks are the property of their respective owners.",
  freeHardenedAndYours: 'Free, hardened, and yours to verify.',
  browseTheCatalogOr: 'Browse the catalog or read the source. No account, no registry to add.',
  browseCharts: 'Browse charts',
  browseImages: 'Browse images',
};

export type Copy = typeof copy;
export default copy;

// Copy for the about page.
const copy = {
  metaTitle: 'About · QuenchWorks',
  metaDescription: 'Why QuenchWorks exists: a free, independent catalog of hardened container images and Helm charts.',
  about: 'About',
  freeHardeningKeptIndependent: 'Free hardening, kept independent',
  forYearsTeamsLeaned: "For years, teams leaned on a free catalog of community images and charts for the databases,\n        caches, and brokers they run every day. When the hardened, low-CVE builds moved behind a paid\n        tier and the free catalog was set aside, a lot of that ground was lost.",
  quenchworksRebuildsThatGround: "QuenchWorks rebuilds that ground in the open. It is a catalog of that same kind of software, from databases\n        and brokers to observability and CI tools, each built on Wolfi, from source or from the project's own official release, into a small nonroot image, CVE-gated at build,\n        signed, and pinned by digest. Everything is free to use and free to verify.",
  itIsAlsoDeliberately: "It is also deliberately independent. The charts are written from each project's own upstream\n        documentation, not adapted from any other vendor, and the images carry our own artwork, not\n        anyone else's trademarks. The point is a clean, honest supply chain you can check yourself.",
  maintainer: 'Maintainer',
  mohammadAbuMattar: 'Mohammad Abu Mattar',
  cloudAndDevopsManager: "Cloud and DevOps Manager at Motory, with around eight years across full-stack, backend, and\n        platform engineering. Day to day that is multi-cloud Kubernetes on AWS, Huawei Cloud, and\n        Hetzner, infrastructure as code with Terraform, and CI/CD on Jenkins and ArgoCD. QuenchWorks\n        brings that same hardening habit to a free, open catalog.",
  quenchworksOrg: 'QuenchWorks org',
  wantAnAppPrioritized: 'Want an app prioritized?',
  requestAnApp: 'Request an app',
  orBrowseThe: 'or browse the',
  roadmap: 'roadmap',
};

export type Copy = typeof copy;
export default copy;

// Copy for the docs/index page.
const copy = {
  n0FixableCves: '0 fixable CVEs',
  aHardTrivyGate: 'A hard Trivy gate; a fixable CVE fails the build, so nothing ships dirty.',
  builtFromSource: 'Built on Wolfi',
  compiledOnWolfiWith: 'From source or the official release, with melange + apko. No Dockerfile, nothing inherited.',
  nonrootReadOnly: 'Nonroot, read-only',
  uid1001ReadOnly: 'Charts run nonroot (nearly all as uid 1001) with a read-only root filesystem and every capability dropped.',
  multiArch: 'Multi-arch',
  linuxAmd64LinuxArm64: 'linux/amd64 + linux/arm64, one signed index.',
  signed: 'Signed',
  cosignKeylessTiedTo: 'cosign keyless, tied to the build workflow and logged in Rekor.',
  pinnedByDigest: 'Pinned by digest',
  chartsReferenceImagesBy: 'Charts reference images by sha256, never a moving tag.',
  docs: 'docs',
  metaTitle: 'Docs · QuenchWorks',
  metaDescription: 'How to install, verify, pin, configure, and migrate to QuenchWorks images and charts.',
  docs2: 'Docs',
  shortPracticalGuidesFor: 'Short, practical guides for using the catalog. Install something, check that you can trust it, pin it, and tune it.',
  guides: 'Guides',
  buildImages: 'Build images',
  reference: 'Reference',
  lookingForASpecific: 'Looking for a specific datastore? Browse',
  allCharts: 'all charts',
  or: 'or',
  allImages: 'all images',
};

export type Copy = typeof copy;
export default copy;

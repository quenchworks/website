// Copy for the how-it-works page.
const copy = {
  theImageFactory: 'The image factory',
  weCompileEachApplication: 'We build each application with melange, from source or from the project\'s own official release, then apko assembles a small nonroot image on top of Wolfi. There are no Dockerfiles and nothing inherited from another distro, so the image carries only what the app needs. A Trivy gate fails the build on any fixable CVE, and a scheduled rebuild keeps the result clean over time.',
  cleanRoomCharts: 'Clean-room charts',
  eachHelmChartIs: 'Each Helm chart is written from the upstream documentation for that application, never copied from another vendor. A shared library chart provides the labels, hardened security contexts, and a resolver that references images strictly by digest. Charts run nonroot on a read-only root filesystem with all capabilities dropped.',
  signedDistribution: 'Signed distribution',
  imagesAndChartsPublish: 'Images and charts publish to GHCR as OCI artifacts and are signed with cosign using GitHub OIDC, so there is no long-lived key. When an image is rebuilt, a workflow prepares the chart change that re-pins it to the new signed digest, and the chart is released only after its install gate passes on a kind cluster. Everything is listed on ArtifactHub, and anyone can verify a signature from their own terminal.',
  metaTitle: 'How it works · QuenchWorks',
  metaDescription: 'The QuenchWorks pipeline: built on Wolfi, clean-room charts, signed and distributed as OCI artifacts.',
  howItWorks: 'How it works',
  fromSourceToA: 'From source to a signed install',
  threeIndependentLayersEach: "Three independent layers, each with a single job. The contract between them is simple: charts\n      reference images only by digest, never a moving tag.",
  seeItInPractice: 'See it in practice on any',
  chart: 'chart',
  pageOrReadThe: 'page, or read the',
  securityModel: 'security model',
};

export type Copy = typeof copy;
export default copy;

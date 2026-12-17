// Copy for the qwdiff project page.
const copy = {
  metaTitle: 'qwdiff · QuenchWorks',
  metaDescription: 'qwdiff compares two container images and shows what an upgrade changes: findings fixed and introduced, packages, executables, runtime config and size. Any registry, Markdown or JSON, a CI exit code. Open source, by QuenchWorks.',
  h1: 'Is this image upgrade safe?',
  lead: 'qwdiff compares two container images and tells you what changes when you move from one to the other. It works on any image in any registry you can pull from, not only QuenchWorks images.',
  cta: 'View on GitHub',
  image: 'Container image',
  changelog: 'Releases',
  sub: 'MIT · Go · Linux, macOS and Windows · image only, no chart',
  termTitle: 'qwdiff, two nats patch releases',
  termNote: 'Real output, cut after the summary. The full report lists the six packages that moved.',
  hWhat: 'What it reports',
  what: [
    { title: 'Findings', body: 'CVEs and GHSAs fixed and introduced, with severity and the version that fixes each.' },
    { title: 'Packages', body: 'OS and language packages whose version moved, and packages added or removed.' },
    { title: 'Executables', body: 'Binaries added or removed, read from the flattened filesystem, so files a later layer deleted do not count.' },
    { title: 'Runtime config', body: 'User, entrypoint, command, working directory, environment and exposed ports.' },
    { title: 'Size', body: 'Download size of each image and the difference.' },
  ],
  vendorLead: 'Moving from a different vendor\'s image shows the bigger picture. From the official <span class="font-mono">nats:2.10.0</span> to the QuenchWorks <span class="font-mono">nats:2.15.4</span>, qwdiff reports 117 findings fixed and a runtime config that changed in 9 places: the image runs as uid 1001, the entrypoint moved to <span class="font-mono">/usr/bin/nats-server</span>, the ports are no longer declared. That is what you check before swapping one for the other.',
  hInstall: 'Install',
  installCli: 'binary: Go or a release tarball, plus Trivy',
  installDocker: 'container: Trivy included',
  installCi: 'CI: block a bump that adds fixable findings',
  exitCodes: 'Exit codes: 0 done, 1 error, 2 usage, 3 new fixable findings (with <span class="font-mono">-fail-on-new</span>). Registry credentials come from your Docker config, the same way <span class="font-mono">docker pull</span> finds them.',
  hLimits: 'Limits',
  limits: [
    { name: 'Findings', body: 'Only as good as Trivy\'s database and what Trivy can see. A statically linked library with no version metadata is invisible to it, and so to qwdiff.' },
    { name: 'Platform', body: 'One per run. Run it again with <span class="font-mono">-platform linux/arm64</span> to compare the other architecture.' },
    { name: 'Download', body: 'Both images are pulled in full, for one platform, into a temporary tarball that is removed afterwards.' },
  ],
};

export type Copy = typeof copy;
export default copy;

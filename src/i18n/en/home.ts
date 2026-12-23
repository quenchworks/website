// Homepage sections: hero, demo, features, adopters, support, call to action.
export default {
  'cta.browse': 'Browse the catalog',
  'cta.docs': 'Read the docs',
  'cta.github': 'View on GitHub',
  'hero.title':
    'Hardened images and charts for the infrastructure you run, with every open CVE published.',
  'hero.subtitle':
    'apps shipped end-to-end as small nonroot container images and signed Helm charts. Built from source on Wolfi, gated on fixable CVEs at build, rescanned nightly, cosign-signed, digest-pinned, and multi-arch. Free and independent.',
  'hero.cta.primary': 'Browse the charts',
  'hero.cta.secondary': 'View on GitHub',
  'hero.statImages': 'hardened images',
  'hero.statCharts': 'signed charts',
  'hero.statCves': 'CVE counts in the security report',
  'hero.statOpen': 'open findings',
  'hero.statFixable': 'fixable',
  'hero.statDistinct': 'different CVEs',
  'hero.statDistinctOne': 'CVE',
  'support.held': 'Held',
  'support.eol': 'End of life',
  'support.heldNote': 'Held: this version will not be updated in the next scheduled release. Its CVEs are listed here but not counted in the catalog totals.',
  'support.eolNote': 'End of life: this image is no longer supported and will not be updated. Its CVEs are listed here but not counted in the catalog totals.',
  'support.reason': 'Reason, as last measured',
  'hero.statRebuild': 'images awaiting rebuild',
  'hero.statRebuildOne': 'image awaiting rebuild',
  'hero.statScanned': 'scanned',
  // --- Homepage sections (Demo, Features, Catalog, Cta) ---
  // INITIAL translations for review.
  'demo.eyebrow': 'See it work',
  'demo.title': 'Pull, verify, deploy. No account.',
  'demo.body':
    'A real terminal, end to end: run a hardened image, check its cosign signature, install the Helm chart, and watch the workload reach Running.',
  'demo.alt':
    'Terminal: docker runs a QuenchWorks Python image and prints its version, cosign verifies the image signature, helm installs the Valkey chart, the pod reaches Running, and Valkey replies PONG.',
  'features.eyebrow': 'How it works',
  'features.title': 'Hardened from source to install.',
  'features.builtFromSource.title': 'Built from source',
  'features.builtFromSource.body':
    'We compile each app from source on Wolfi with melange, then apko assembles a small nonroot image. No Dockerfiles, and nothing inherited from another distro.',
  'features.zeroCve.title': 'A fixable CVE fails the build',
  'features.zeroCve.body':
    'A Trivy gate fails the build on any fixable CVE. Every image is rescanned nightly and rebuilt when a fix lands. A CVE that waits on an upstream release stays open, and the security report lists it.',
  'features.signed.title': 'Signed and attested',
  'features.signed.body':
    'Every image is cosign-signed, with an SLSA build-provenance attestation and an SPDX SBOM attached to the same digest. Verify all three from your own terminal.',
  'features.pinned.title': 'Pinned by digest',
  'features.pinned.body':
    'Charts point at images by sha256 digest, never a moving tag. What you install is exactly what passed the gate.',
  'cta.title': 'Free, independent, and yours to verify.',
  'cta.body':
    'No paywall and no lock-in. Pull an image, check the signature yourself, then install the chart. You never have to take our word for it.',
  'cta.primary': 'Browse the charts',
  'cta.request': 'Request an app',
  'adopters.title': 'Who uses QuenchWorks',
  'adopters.body': 'Organizations running QuenchWorks images or charts, listed with their permission.',
  'adopters.empty': 'Running QuenchWorks in production? Tell us and we will list your organization here, with your permission.',
  'adopters.add': 'Add your organization',
} as const;

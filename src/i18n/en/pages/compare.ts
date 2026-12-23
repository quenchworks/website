// Copy for data/compare.ts.
const copy = {
  verdictLabel: {
    Free: 'Free',
    Paid: 'Paid',
    Freemium: 'Freemium',
    Varies: 'Varies',
    Yes: 'Yes',
    No: 'No',
    Partial: 'Partial',
    'n/a': 'n/a',
  },
  rows: {
    i0: {
      label: 'Price / free tier',
      cells: {
        i1: {
          n: 'Bitnami Secure Images is commercial; a latest-only hardened community set and a frozen legacy registry remain',
        },
        i2: {
          n: 'A small set of Starter images is free; the full catalog is a paid subscription',
        },
        i3: {
          n: 'Docker Hardened Images opened as free, Apache-2.0 open source in Dec 2025',
        },
        i4: {
          n: 'Commercial platform; public pricing for image access is not published',
        },
        i5: {
          n: 'Commercial; a free open-source program exists for eligible projects',
        },
      },
    },
    i1: {
      label: 'Built on Wolfi',
      cells: {
        i1: {
          n: 'Photon OS based (Debian for legacy images), not Wolfi',
        },
        i2: {
          n: 'Wolfi-based',
        },
        i3: {
          n: 'Built on Debian and Alpine',
        },
        i4: {
          n: 'Curated / optimized upstream images, not a Wolfi rebuild',
        },
        i5: {
          n: 'Proprietary from-source build, not Wolfi',
        },
      },
    },
    i2: {
      label: 'Zero-CVE goal and rescan cadence',
      cells: {
        i0: {
          n: 'A fixable CVE fails the build; nightly rescan, images with a fix available rebuilt',
        },
        i1: {
          n: 'Near-zero-CVE goal; cadence not publicly specified here',
        },
        i2: {
          n: 'Near-zero-CVE goal with frequent rebuilds',
        },
        i3: {
          n: 'Near-zero-CVE goal; paid tiers add a remediation SLA',
        },
        i4: {
          n: 'Near-zero-CVE goal via continuous hardening',
        },
        i5: {
          n: 'Near-zero-CVE goal; paid tiers add a remediation SLA',
        },
      },
    },
    i3: {
      label: 'Signed (cosign keyless)',
      cells: {
        i1: {
          n: 'Signed images',
        },
        i4: {
          n: 'Cryptographic signing',
        },
        i5: {
          n: 'Cosign signatures',
        },
      },
    },
    i4: {
      label: 'SBOM (SPDX or CycloneDX)',
      cells: {
        i0: {
          n: 'SPDX',
        },
        i3: {
          n: 'SPDX and CycloneDX',
        },
      },
    },
    i5: {
      label: 'SLSA build provenance',
      cells: {
        i0: {
          n: 'GitHub attestations, SLSA Build Level 2',
        },
        i1: {
          n: 'Attestations vary by offering',
        },
        i2: {
          n: 'SLSA Build Level 3 (third-party assessed)',
        },
        i3: {
          n: 'SLSA Build Level 3',
        },
        i4: {
          n: 'SLSA Level 3 (per vendor)',
        },
        i5: {
          n: 'SLSA Level 3-aligned (per vendor)',
        },
      },
    },
    i6: {
      label: 'Multi-arch (amd64 + arm64)',
      cells: {
        i4: {
          n: 'Not confirmed across the catalog',
        },
        i5: {
          n: 'Not confirmed from a primary source',
        },
      },
    },
    i7: {
      label: 'Helm charts included',
      cells: {
        i1: {
          n: 'Behind the paid catalog',
        },
        i2: {
          n: 'Images focused',
        },
        i4: {
          n: 'Charts-compatible images; integrates with existing charts',
        },
        i5: {
          n: 'Helm charts offered',
        },
      },
    },
    i8: {
      label: 'Charts pin images by digest',
      cells: {
        i1: {
          n: 'Not confirmed here',
        },
        i3: {
          n: 'Not confirmed here',
        },
        i4: {
          n: 'No first-party charts',
        },
        i5: {
          n: 'Not confirmed here',
        },
      },
    },
    i9: {
      label: 'License transparency, clean alternatives flagged',
      cells: {
        i0: {
          n: 'Source-available apps are labeled, with an OSI-clean alternative named',
        },
      },
    },
    i10: {
      label: 'Open and free to verify',
      cells: {
        i0: {
          n: 'Public images, charts, and build workflows',
        },
        i1: {
          n: 'Full catalog gated behind a subscription',
        },
        i2: {
          n: 'Full catalog gated behind a subscription',
        },
        i3: {
          n: 'Free, open-source catalog with public attestations',
        },
        i4: {
          n: 'Commercial platform; not a fully open catalog',
        },
        i5: {
          n: 'Commercial; open-source program for eligible projects',
        },
      },
    },
  },
  differentiators: {
    i0: {
      label: 'Free, no account',
      body: 'Pull images and deploy charts with no subscription, no login, and no registry to add.',
    },
    i1: {
      label: 'Fully public, verifiable',
      body: 'Images, charts, and the proof (SBOM and SLSA provenance) are public for anyone to check.',
    },
    i2: {
      label: 'Charts pinned by digest',
      body: 'Signed Helm charts reference their image by sha256, never a moving tag.',
    },
    i3: {
      label: 'License honesty',
      body: 'Source-available apps are labeled as such, each with an OSI-clean alternative named.',
    },
  },
  vendorMeta: {
    QuenchWorks: {
      blurb: 'Independent, fully public hardened catalog. Wolfi-built images and signed Helm charts pinned by digest, no account needed.',
    },
    Bitnami: {
      blurb: "Broadcom's commercial Bitnami Secure Images. The free community catalog was retired, leaving a frozen legacy registry behind.",
    },
    Chainguard: {
      blurb: 'Premium Wolfi-based minimal images. A small Starter set is free; the full catalog is a paid subscription.',
    },
    Docker: {
      blurb: 'Docker Hardened Images, opened as a free, Apache-2.0 open-source catalog in late 2025. Built on Debian and Alpine.',
    },
    RapidFort: {
      blurb: 'Curated, optimized images that strip attack surface from upstream containers. Commercial platform.',
    },
    Minimus: {
      blurb: 'Proprietary from-source minimal images. Commercial, with a free program for eligible open-source projects.',
    },
  },
  vendorIntro: {
    bitnami: {
      headline: 'A free, signed replacement for Bitnami',
      body: 'Broadcom moved the free Bitnami secure-images catalog to a paid model in 2025, leaving teams that built on bitnami/* images and charts looking for a maintained, hardened replacement. QuenchWorks is that replacement: a free, MIT-licensed, clean-room catalog of container images built to a 0-fixable-CVE gate, plus signed Helm charts. It is built independently on Wolfi. It is not a fork or copy of Bitnami charts, and every claim is yours to verify.',
    },
    chainguard: {
      headline: 'A fully-free alternative to Chainguard',
      body: 'Chainguard ships excellent Wolfi-based minimal images, but the full catalog sits behind a paid subscription and a small free Starter set. QuenchWorks is also Wolfi-built, with a gate that fails any build carrying a fixable CVE. The whole catalog, images and signed Helm charts pinned by digest, is free, public, and needs no account.',
    },
    docker: {
      headline: 'QuenchWorks vs Docker Hardened Images',
      body: 'Docker Hardened Images opened as a free, Apache-2.0 catalog in late 2025, built on Debian and Alpine. QuenchWorks takes a different base, every app built on Wolfi from source or its official release, and ships first-party signed Helm charts that pin their image by digest, so the comparison is more about approach than price.',
    },
    rapidfort: {
      headline: 'A from-source alternative to RapidFort',
      body: 'RapidFort curates and optimizes upstream images to strip attack surface, as a commercial platform. QuenchWorks instead builds each app on Wolfi, from source or its official release, behind a CVE gate that fails on any fixable finding, and ships signed Helm charts pinned by digest: free, public, and fully verifiable.',
    },
    minimus: {
      headline: 'A free, open alternative to Minimus',
      body: 'Minimus ships proprietary from-source minimal images as a commercial product, with a free program for eligible open-source projects. QuenchWorks is from-source and minimal too, but free for everyone, fully public, and shipped with signed Helm charts pinned by digest.',
    },
  },
  ui: {
    eyebrow: 'Alternatives',
    hubTitle: 'Switching from another provider?',
    hubIntro: 'Whatever hardened-image catalog you use today, QuenchWorks gives you a free, fully public, no-account alternative: images built on Wolfi from source or the official release behind a CVE gate that fails on any fixable finding, and signed Helm charts pinned by digest. Pick your current provider below to see how the two line up, feature by feature.',
    leads: 'Where QuenchWorks leads',
    holdsUp: 'Where {vendor} holds up',
    fullComparison: 'Full comparison',
    browseCharts: 'Browse charts',
    migrate: 'Migrate',
    featureByFeature: 'QuenchWorks vs {vendor}, feature by feature',
    conservative: 'Conservative on purpose: where a fact about {vendor} could not be confirmed from a primary source, it is marked "Varies" or "Partial" rather than guessed. Verify every claim against {vendor}\'s own public sources before relying on it.',
    ctaTitle: 'Free, signed, and yours to verify.',
    ctaBody: 'Browse the catalog or read the source. No account, no registry to add.',
    migrationGuide: 'Migration guide',
    closelyMatched: 'Closely matched across the board.',
    noParity: 'No clear parity to call out here.',
    hubCtaTitle: 'Want every provider side by side?',
    hubCtaBody: 'The full comparison table puts QuenchWorks next to every provider, feature by feature.',
    browseAll: 'Browse all',
    fullTable: 'Full table',
  },
  groupTitles: {
    i0: 'Access & cost',
    i1: 'Build & hardening',
    i2: 'Supply chain',
    i3: 'Charts & licensing',
  },
  shortfallsHeading: 'Where QuenchWorks falls short',
  shortfalls: {
    i0: {
      label: 'No paid support or SLA',
      body: 'There is no support contract and no remediation deadline. Several paid providers sell both.',
    },
    i1: {
      label: 'Some images wait on upstream',
      body: 'When a fix needs an upstream or Wolfi release, the image is marked Held and its CVEs stay open until that release. The security report lists each one.',
    },
    i2: {
      label: 'End of life means no more builds',
      body: 'When an upstream project stops, its image moves to the End of life tab and is not rebuilt. Published tags stay pullable.',
    },
    i3: {
      label: 'Charts are tested on kind',
      body: 'Every chart passes an install gate on a kind cluster in CI. Managed clouds are not in the test matrix.',
    },
  },
  liveCopy: {
    images: '{n} images',
    charts: '{n} signed charts',
    fixable: '{n} fixable findings open in supported images',
    scanned: 'scanned {n}',
    report: 'Security report',
  },
  migrateSteps: {
    i0: {
      title: 'Swap the reference',
      body: 'Find the same app on the images page and point your manifest, Dockerfile or values at ghcr.io/quenchworks/images/<app>, pinned by the digest shown there.',
    },
    i1: {
      title: 'Match the user',
      body: 'Most QuenchWorks images run as uid 1001; the image page shows the exact one. Check yours with docker inspect -f "{{.Config.User}}" <old-image>. If it differs, give existing volumes to 1001: set fsGroup: 1001 on the pod, or chown the volume once.',
    },
    i2: {
      title: 'Check the entrypoint',
      body: 'Compare docker inspect -f "{{json .Config.Entrypoint}} {{json .Config.Cmd}}" for both images. Most QuenchWorks images have no shell, so a command that wraps the app in sh -c should call the binary directly.',
    },
    i3: {
      title: 'Verify, then deploy',
      body: 'Run cosign verify on the new image (the command is on every image page), then roll out with the same release name and volume, so the data stays where it is.',
    },
    i4: {
      title: 'Prefer the chart',
      body: 'Running hand-written manifests? Most apps have a signed chart at oci://ghcr.io/quenchworks/charts/<app> with the image pinned, probes, a NetworkPolicy and generated passwords. Install it with --wait against your existing volume.',
    },
  },
  vendorMigration: {
    bitnami: {
      notes: {
        i0: 'Bitnami ships charts as well as images, so the chart values change too: databases keep storage under primary.persistence as Bitnami does while most other charts have a flat persistence block, the image is pinned by digest, and the global toggles and permission init containers are gone. The full guide covers values, bundled databases and moving stateful data.',
      },
    },
    chainguard: {
      notes: {
        i0: 'If you pull the free :latest tags, switch to a version tag plus its digest: QuenchWorks publishes a tag for each supported version line, so an upgrade is a choice you make, not a pull that moves.',
        i1: 'Step 2 matters most here: compare the uid of your current image with 1001 before pointing it at an existing volume.',
      },
    },
    docker: {
      notes: {
        i0: 'QuenchWorks images pull anonymously from GHCR. If your cluster holds a registry login or pull secret only for hardened images, you can drop it after the switch.',
        i1: 'If you use a -dev variant for its shell, check whether you still need one: QuenchWorks images that need a shell carry busybox, and the rest are built without one.',
      },
    },
    rapidfort: {
      notes: {
        i0: 'A hardened copy of an upstream image keeps that image\'s file layout and environment variables. QuenchWorks images are built with their own layout, so read the image page or chart README for the config paths and variables before you switch.',
      },
    },
    minimus: {
      notes: {
        i0: 'Minimal images on both sides: once the user (step 2) and the entrypoint (step 3) match, the move is a reference swap.',
      },
    },
  },
  migrateUi: {
    title: 'Migrate from {vendor}',
    before: 'Before',
    after: 'After',
    differs: 'What is different for {vendor}',
    guide: 'Full {vendor} migration guide',
    help: 'Stuck on a step? Open an issue and it lands on the project board.',
  },
};

export type Copy = typeof copy;
export default copy;

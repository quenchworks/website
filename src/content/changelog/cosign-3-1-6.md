---
date: 2026-12-29
title: "Our images verify with cosign 3.1.6 and newer again"
tags: [images]
summary: "cosign 3.1.6 and newer answered \"no matching signatures\" for our images. The signatures were there, in the older format. Every build now signs in both formats, and we signed the published images again."
issue: https://github.com/quenchworks/images/issues/354
---

- **What went wrong:** our images carry their SBOM and build provenance as Sigstore bundles. Once an image has a bundle, cosign 3.1.6 and newer look for the signature in that format only. Ours was in the older one.
- **What changed:** each build signs in both formats, then checks the result with cosign 3.1.7. Older cosign releases go on working.
- **What you need to do:** nothing. The digests are the same, so pinned images and charts stay as they are.
- **Check one yourself** with the command on any [image page](https://quench-works.com/images/).

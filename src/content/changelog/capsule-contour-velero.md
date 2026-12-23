---
title: "Capsule 0.16, Contour 1.34 and Velero 1.19 charts"
date: 2026-12-22
summary: "Five charts moved to new upstream lines. Capsule 0.16.1 and Contour 1.34.0 fix seven upstream security advisories between them. Capsule now runs replication as a second Deployment, and its release gate proves a tenant owner cannot edit a replicated object. Velero 1.19.0 drops restic, so take a kopia backup before you upgrade. Temporal 1.33.0 applies its visibility schema update when the pod starts. The VictoriaMetrics operator 0.76.0 adds the VMEstimator CRD. Helm does not upgrade CRDs: each README gives the command to apply them first."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---

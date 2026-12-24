---
date: 2026-12-24
title: "New: know before a volume is full"
tags: [charts]
summary: "volume-stack measures every PersistentVolume in use, warns you before one is full, and shows how long each will last."
issue: https://github.com/quenchworks/charts/issues/133
---

- **Three alerts for your volumes.** Less than 10% is free, the volume will be full within 4 days, or it is running out of inodes. You can change both limits. A fourth alert tells you when the stack cannot read a node.
- **One dashboard.** Every volume, sorted by how much is used, with the time it has left.
- **It may list the nodes and read their metrics, and nothing else.** The release test checks that it cannot read Pods or Secrets.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.
- **What it cannot see:** volumes that no Pod uses, and `hostPath` or `local-path` volumes, because Kubernetes does not measure them.

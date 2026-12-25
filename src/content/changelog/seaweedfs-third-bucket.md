---
date: 2026-12-25
title: "Fixed: a third SeaweedFS bucket could not store anything"
tags: [images, charts]
summary: "The first two buckets took all the space units SeaweedFS allows by default, so every write to a third one failed. Upgrade the seaweedfs chart, or the stack that brings it."
issue: https://github.com/quenchworks/images/issues/335
---

- **What went wrong.** SeaweedFS keeps data in volumes and allows 10 of them unless told otherwise. The first bucket takes 7 and the second one the rest. A third bucket could be created, but every file sent to it failed with `InternalError`.
- **What changed.** The image now allows 1000 volumes. They take no disk space until they are used, and SeaweedFS still stops writing before the disk is full.
- **What to do.** Upgrade the `seaweedfs` chart. `backup-stack`, `lakehouse-stack` and `kubeflow-pipelines` include SeaweedFS and get the fix with their next version. Your data stays where it is.
- **If you set `-volume.max` yourself,** your value still wins.

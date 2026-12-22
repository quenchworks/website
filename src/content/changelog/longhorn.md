---
title: "Longhorn 1.13 chart, and a fix for its images"
date: 2026-12-22
summary: "Longhorn now has a chart that runs entirely on catalog images: replicated block storage with snapshots, backups to S3 or NFS, and ReadWriteMany volumes over NFSv4. Writing its release gate on a real node found that our longhorn-manager and longhorn-share-manager images lacked blkid and other filesystem tools, so volumes attached but never mounted. Both are rebuilt; if you pulled either before 2026-12-22, pull it again. The gate writes and reads back ReadWriteOnce and ReadWriteMany volumes, grows one while mounted, takes a support bundle, upgrades and uninstalls. Backups are not covered by the gate yet, and only the V1 data engine is supported."
tags: [charts, images]
issue: https://github.com/quenchworks/charts/issues/98
---

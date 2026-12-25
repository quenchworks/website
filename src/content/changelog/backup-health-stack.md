---
date: 2026-12-25
title: "New: know when a backup failed or is too old"
tags: [charts]
summary: "backup-health-stack watches the backup schedules of Velero, K8up, VolSync, CloudNativePG and Longhorn and warns you when the newest good backup is too old."
issue: https://github.com/quenchworks/charts/issues/143
---

- **It watches the age of the newest good backup.** So it also notices when the backup tool is switched off and nothing starts any more.
- **It knows five tools.** Velero, K8up, VolSync, CloudNativePG and Longhorn keep their results in Kubernetes. The stack finds them by itself, in every namespace.
- **It tells you about failed backups,** also when Velero saved only a part, and about plans that never made a good one.
- **It notices when Velero or Longhorn cannot reach its storage.** Then you can neither back up nor restore.
- **A weekly backup gets its own limit.** The general one is 26 hours, which fits a daily backup.
- **It never sees the keys of your backup storage.** It may list schedules and results, not Secrets.
- **It cannot tell whether a backup can be restored.** Try a restore now and then.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

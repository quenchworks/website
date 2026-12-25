---
date: 2026-12-25
title: "Fixed: Pi-hole blocked nothing, VolSync restic backups failed"
tags: [images, charts]
summary: "Four images lacked GNU tools that their own scripts call. Upgrade the pihole and volsync charts now: Pi-hole took in no block list, and every VolSync restic backup failed."
issue: https://github.com/quenchworks/images/issues/335
---

Four images had only BusyBox, but the scripts inside them call options that only the GNU tools know. They have those tools now.

- **Pi-hole downloads its block lists again.** The update failed on every list and still said "Done", so nothing was blocked. After you upgrade an existing install, open Tools, then Update Gravity, and run it once.
- **VolSync restic backups work.** Every one of them failed before. A restore with `restoreAsOf` restored nothing and still reported success. If you back up with restic, upgrade and check that a new snapshot appears. Copies with rsync-tls were not affected.
- **Apprise API cleans up after itself.** Its daily cleanup failed each time, so finished reminders and unused locks stayed on disk.
- **The certificate scripts in the Wazuh indexer image can work out dates.** They stopped with an error before.
- **Our tests missed this.** They started each app but never ran these scripts. The tests for Pi-hole and VolSync now take in a real block list, and back up and restore a real file. The Apprise test fails when the cleanup does.

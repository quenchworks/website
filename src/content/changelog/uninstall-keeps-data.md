---
date: 2026-12-30
title: "helm uninstall no longer deletes your data"
tags: [charts]
summary: "Nearly 300 charts now keep their volumes and generated passwords, so a new install under the same name goes on with the old data."
issue: https://github.com/quenchworks/charts/issues/177
---

- **Volumes stay.** Many app charts own a plain volume, and `helm uninstall` deleted it together with your files. Now it stays, as database volumes always did.
- **Passwords and keys stay too.** A database kept its data, but the generated password was deleted. The next install made a new one, and the database refused it.
- **Upgrade before you uninstall.** The protection is part of the new chart versions. On an older one, `helm uninstall` still deletes these.
- **Tested** on PostgreSQL, MySQL, MariaDB and MongoDB: write, uninstall, install again, read. The test runs at every change to these four charts.
- **To delete everything,** see [Uninstall](https://quench-works.com/docs/chart-quickstart/#uninstall).

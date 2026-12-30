---
date: 2026-12-30
title: "OpenCloud: your files, without a database"
tags: [images, charts]
summary: "New image and chart. File sync, sharing and a web UI in one server, on one volume."
issue: https://github.com/quenchworks/images/issues/366
---

- **[Image](https://quench-works.com/images/opencloud/) and [chart](https://quench-works.com/charts/opencloud/)** for OpenCloud 9.3.0. It continues ownCloud Infinite Scale and brings its own sign-in.
- **The admin password is generated.** It is in a Secret, and is read on the first start only.
- **Tested with real files.** The release test uploads a file and compares it after a restart, behind a TLS-ending ingress, and after an uninstall with a new install.
- **This is the rolling release.** OpenCloud recommends its production line for serious use. We do not build 7.2 yet: its web UI locks many packages with known flaws.
- **Some flaws stay open.** The built-in sign-in uses go-jose v3, which has no fixed release.

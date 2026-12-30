---
date: 2026-12-30
title: "OpenList: one file browser for all your storage"
tags: [images, charts]
summary: "New image and chart. Local disks, S3 and cloud storage in one tree, over the web and WebDAV."
issue: https://github.com/quenchworks/images/issues/360
---

- **[Image](https://quench-works.com/images/openlist/) and [chart](https://quench-works.com/charts/openlist/)** for OpenList 4.2.10, on SQLite, PostgreSQL or MySQL.
- **No open setup page.** In OpenList itself the first visitor becomes the admin. Ours makes the admin before it takes a request, and the password stays out of the log.
- **The sign-in lock holds.** OpenList locks an address after five wrong passwords, but believes every client's `X-Forwarded-For`, so a new address in it gives five more tries. Our image believes only your proxies.
- **Tested with real files.** The release test stores files over WebDAV and reads them again after a restart, an upgrade to TLS, and an uninstall with a new install.
- **Not included:** ffmpeg, so videos have no thumbnails.

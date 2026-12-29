---
date: 2026-12-29
title: "Ryot 10.7.4: replace your integration keys after the upgrade"
tags: [images, charts]
summary: "Ryot before 10.7.1 could show integration keys, notification tokens and webhook addresses to people who opened a public profile or a shared link. Our image and chart are on 10.7.4. If you ever shared anything, replace those keys."
issue: https://github.com/quenchworks/charts/issues/88
---

- **Who needs to act:** anyone whose Ryot profile was ever public, or who shared an access link, read-only links included.
- **What to replace:** integration API keys, notification tokens and webhook URLs. Make new ones at each provider, put them into Ryot, then revoke the old ones.
- **Review your access links.** The upgrade leaves existing links working. Revoke any you do not recognize.
- **Imports:** a file you uploaded before the upgrade for an import that had not started must be uploaded again.
- **Notifications inside your network:** Ryot now sends web notifications to public HTTPS addresses only. For your own Gotify, ntfy or Apprise, set `NOTIFICATIONS_ALLOW_PRIVATE_NETWORKS=true` under `settings`.
- The [chart's README](https://quench-works.com/charts/ryot/) has the same notes, and the [upstream release](https://github.com/IgnisDa/ryot/releases/tag/v10.7.0) lists every fix.

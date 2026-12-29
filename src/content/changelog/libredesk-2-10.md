---
date: 2026-12-29
title: "Libredesk: shared inboxes and live chat"
tags: [images, charts]
summary: "New image and chart. A support desk for e-mail and website chat, with PostgreSQL and Valkey included."
issue: https://github.com/quenchworks/images/issues/357
---

- **[Image](https://quench-works.com/images/libredesk/) and [chart](https://quench-works.com/charts/libredesk/)** for Libredesk 2.10.0: shared e-mail inboxes, live chat, automations and a help center.
- **The key that protects your inbox passwords is yours.** The chart makes it once and keeps it. Back it up together with the database.
- **Newer libraries than upstream.** The web app moves to vue-i18n 11, because version 9 has open security advisories.
- **Tested with a whole chat.** The release test writes as a visitor, sends a picture and answers as an agent. It does so again after a restart, a lost Valkey Pod, an upgrade, and an uninstall with a new install.

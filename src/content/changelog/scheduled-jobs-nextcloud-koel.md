---
date: 2026-12-28
title: "Fixed: scheduled jobs in Nextcloud, Koel, Lychee and Firefly III"
tags: [images, charts]
summary: "Nextcloud, Koel, Lychee and Firefly III now run their scheduled jobs. Before, they waited for somebody to open a page, or never ran."
issue: https://github.com/quenchworks/images/issues/348
---

- **Some apps have work to do while nobody looks at them.** Upstream starts it with cron or a scheduler. Our images started only the web server, so that work waited or never happened, and nothing said so.
- **Nextcloud** runs its background jobs every five minutes, also when nobody has a page open.
- **Koel** scans the music folder, syncs podcasts and cleans up once a day.
- **Lychee** sends its weekly e-mail about new photos, if you turned that on.
- **Firefly III** runs its daily job, for example for recurring transactions.
- **Pi-hole, Snipe-IT, Kanboard and Leantime** were fixed earlier this month.
- **What you should do:** upgrade the chart. The start test of each image now checks that the scheduler runs.

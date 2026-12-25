---
date: 2026-12-25
title: "Fixed: scheduled jobs in Pi-hole, Snipe-IT and Kanboard"
tags: [images, charts]
summary: "Three apps never ran the jobs that upstream runs on a schedule: block list updates, alerts, backups and reminders. They run now, after you upgrade the chart."
issue: https://github.com/quenchworks/images/issues/348
---

These apps need a job that runs at fixed times. Upstream's own images start it, ours started only the web server, and nothing told you.

- **Pi-hole downloads its block lists again every week.** Before, it loaded them at the first start and never again. The job fails when a list cannot be downloaded, so you can see it. Turn it off with `listUpdate.enabled=false`.
- **Snipe-IT sends its alerts and makes its weekly backup.** The alerts cover low stock, expiring items, and check-ins and audits that are due. If you set up e-mail, expect the ones that are due to arrive. The backups go to the data volume, so check its free space.
- **Kanboard runs its daily job at 08:00.** It reminds people of overdue tasks, runs daily triggers and updates the project statistics. The time is UTC unless you set a time zone.
- **More apps to check.** The linked issue lists the ones we still have to compare with upstream.

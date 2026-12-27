---
date: 2026-12-27
title: "New: an alert that arrives while cluster DNS is down"
tags: [charts]
summary: "dns-health-stack asks every DNS Pod in your cluster real questions, tells you when DNS fails or slows down, and does not need that DNS to reach you."
issue: https://github.com/quenchworks/charts/issues/146
---

- **When cluster DNS fails, every app looks broken at once.** `ClusterDnsDown` names the real cause.
- **The message still leaves.** The stack finds its own parts by IP, and Alertmanager uses the DNS of the node. We switched DNS off in a whole test cluster, and the alert arrived outside.
- **It finds the hidden cases:** one broken DNS Pod out of several, names that fail only outside the cluster, slow answers, and errors for a single zone.
- **It warns you before the next restart.** If CoreDNS refuses a changed configuration it keeps running, but will not start again.
- **One dashboard** shows every DNS Pod, its answer time and its errors.
- **New in the Alertmanager chart 1.2:** `dnsPolicy: Default` gives your own setup the same protection.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

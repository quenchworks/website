---
date: 2026-12-27
title: "New: know when an app cannot grow any more"
tags: [charts]
summary: "scaling-health-stack tells you when an autoscaler is stuck, a namespace quota is almost full, or a disruption budget blocks every node drain."
issue: https://github.com/quenchworks/charts/issues/147
---

- **An app can stop growing without anything failing.** You notice when it is slow. This stack tells you before.
- **Autoscalers:** one that runs its maximum and wants more, and one that cannot read its metric or find its target.
- **Quotas:** one that is almost full, and Deployments whose new Pods Kubernetes refuses.
- **Node drains:** a disruption budget that lets no Pod leave, so `kubectl drain` and node upgrades wait forever.
- **It stays quiet about what you chose:** an app scaled to 0, an autoscaler at its minimum or with a fixed size, a quota of 0.
- **One dashboard** lists every autoscaler and quota with its use, and the budgets that let no Pod leave.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

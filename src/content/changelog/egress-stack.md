---
title: "egress-stack: see and limit what leaves the cluster"
date: 2026-12-23
summary: "The new egress-stack chart (1.0.2026122300) closes the namespaces you list, so that their pods can reach the outside only through a proxy. A Grafana dashboard shows which app called which name and what was refused, and an alert fires for an app that is refused often. You can install it first without closing anything, to learn which names your apps use. It combines Smokescreen, Vector, Loki and Grafana. Closing a namespace needs a network plugin that enforces NetworkPolicy."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/124
---

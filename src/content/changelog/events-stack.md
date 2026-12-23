---
title: "events-stack: the events of the cluster, kept for 30 days"
date: 2026-12-23
summary: "The new events-stack chart (1.0.2026122300) keeps Kubernetes events, which the cluster itself deletes after an hour. Fluent Bit reads them, Loki keeps them for 30 days, and a Grafana dashboard shows what went wrong by namespace and object. When Loki is down, the events wait on a volume and are sent later. Whoever can sign in to Grafana sees the events of all namespaces. Install it once per cluster."
tags: [charts, observability]
issue: https://github.com/quenchworks/charts/issues/125
---

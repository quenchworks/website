---
title: "Vault, Flux, Harbor, Traefik and the observability stacks on their newest lines"
date: 2026-12-22
summary: "More charts moved to the newest upstream versions, including Vault 2.2.3, Flux 2.10.2, Harbor 2.16.0, SPIRE 1.17.0, Tekton 1.19.0, Strimzi 1.4.0 with Kafka 4.4.0, and Traefik 3.8.3. NGINX Gateway Fabric 2.9.2 fixes five CVEs and needs Gateway API 1.7, so upgrade the gateway-api-crds chart first. Meilisearch 1.60 refuses to open a database from an older version: set upgradeDatabase to true for that upgrade, and take a snapshot before it. Flux no longer gets the permission for per-object cloud identity unless you set objectLevelIdentity.enabled. The logging, tracing, observability and LGTM stacks run Vector 0.64, OpenTelemetry Collector 0.167 and kube-state-metrics 2.21. The README of each chart lists what to do before you upgrade. MediaWiki 1.47.1 includes a set of upstream security fixes, and the chart updates the database schema for you."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---

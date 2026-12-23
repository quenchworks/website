---
title: "victoria-stack: metrics and logs on VictoriaMetrics"
date: 2026-12-23
summary: "The new victoria-stack chart (1.0.2026122300) installs metrics and logs for a cluster in one step. VictoriaMetrics scrapes the cluster, Vector sends every pod's log to VictoriaLogs, and Grafana has four dashboards for the metrics. No operator and no CRDs. Logs are searched in VictoriaLogs' own page, because Grafana needs a plugin for them that our image does not contain. The release test writes a line from a pod, finds it under that pod's name with the time it was written, and finds it again after a restart."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/107
---

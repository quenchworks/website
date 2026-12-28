---
date: 2026-12-28
title: "New: know when your monitoring itself has stopped"
tags: [charts]
summary: "monitoring-health-stack watches the Prometheus and Alertmanager you already run, and tells you when they are down, cannot reach anybody or store nothing."
issue: https://github.com/quenchworks/charts/issues/149
---

- **When Prometheus stops, every alert stops with it,** and nothing says so. This stack is a small second set of monitoring that watches the first one.
- **It tells you** when a server is down, a rule fails, an alert does not reach Alertmanager, a message cannot be sent, a new configuration was refused, or the disk is full.
- **A heartbeat goes to an address outside the cluster.** If the reports stop, the cluster or this stack is down.
- **We broke eight real servers to test it.** A healthy pair beside them stayed quiet.
- **You list the servers to watch and add your Slack or e-mail address.** Nothing is watched and nobody is told until you do. The README has an example.

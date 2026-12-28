---
date: 2026-12-28
title: "New: the alerts of six stacks in one chart"
tags: [charts]
summary: "cluster-health-stack watches apps, CronJobs, scaling, volumes, nodes and the Kubernetes API with one Prometheus instead of six."
issue: https://github.com/quenchworks/charts/issues/151
---

- **One chart for the whole cluster.** It has the 34 alerts and the dashboards of six of our stacks: apps, CronJobs, scaling, volumes, nodes and the Kubernetes API.
- **It asks for 712 MiB of memory.** The six stacks together ask for 3784 MiB, because each one brings its own Prometheus, Alertmanager and Grafana.
- **You set your Slack or e-mail address once.** Nobody is told until you do.
- **Each group can be turned off,** and has the same limits as its single stack.
- **The rules stay the same as in the single stacks.** A check fails our build when they differ.
- **You have some of the six already?** The README says how to move.

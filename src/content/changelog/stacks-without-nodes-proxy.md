---
date: 2026-12-24
title: "Security: four monitoring stacks with fewer rights"
tags: [charts, security]
summary: "observability-stack, lgtm-stack, victoria-stack and cost-stack no longer hold a right that also allowed running commands in every Pod."
issue: https://github.com/quenchworks/charts/issues/134
---

- **What was wrong.** These stacks read node metrics through the API server, which needs the right `nodes/proxy`. The same right lets its holder run commands in any Pod of the cluster.
- **What changed.** They now read each node directly, with a right that covers metrics only. The release test of each stack checks this.
- **What to do.** Upgrade to cost-stack 1.7, lgtm-stack 1.11, observability-stack 1.16 or victoria-stack 1.1. Your nodes must accept connections from the stack on port 10250.
- **If you wrote your own Prometheus configuration** for cost-stack or observability-stack, copy the new node jobs from the chart's `values.yaml`. The old ones get an error 403.
- **In your own dashboards,** the `instance` label of these metrics is now the name of the node.

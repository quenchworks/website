---
date: 2026-12-25
title: "kubectl drain no longer waits for ever"
tags: [charts]
summary: "About 180 charts kept their only Pod on its node, so draining the node, or upgrading the cluster, never ended."
issue: https://github.com/quenchworks/charts/issues/138
---

- **What was wrong.** These charts asked Kubernetes to keep at least one Pod running. With one replica, which is the default, that Pod could never move.
- **What changed.** One Pod may now leave its node at a time. A single Pod moves to another node, and an app with three loses at most one.
- **With one replica the app is down while it moves.** Run two or more to avoid that.
- **Your own setting stays.** If you set `minAvailable` or `maxUnavailable`, nothing changes for you.
- **Upgrade with `--reset-then-reuse-values`**, not `--reuse-values`, which keeps the old default.
- **It cannot come back.** A new check renders every chart and fails when a budget blocks a drain.

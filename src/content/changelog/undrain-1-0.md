---
date: 2026-12-29
title: "undrain: know what blocks a node drain before you drain"
tags: [tools, images, charts]
summary: "A new tool of ours. It finds the pods that would hold up a node drain, says why, and stops broken pods from holding a node where you opt in."
issue: https://github.com/quenchworks/undrain/issues/1
---

- **Try it with nothing installed:** `go install github.com/quenchworks/undrain/src/cmd/undrain@latest`, then `undrain check`. It needs only the right to list pods and disruption budgets, and it evicts nothing.
- **It tells apart what Kubernetes does not:** `kubectl drain` gives one message for a budget that waits for a pod to recover and for a budget that can never be met.
- **Good before an upgrade:** exit code 3 when something blocks, so a script can stop in time.
- **The fix is opt-in** and can be taken back: `undrain.quench-works.com/allow-unhealthy=true`, later `restore=true`. Then a drain may take pods that are not ready. Ready pods stay protected.
- Read more on its [page](https://quench-works.com/projects/undrain/), or install the [chart](https://quench-works.com/charts/undrain/).

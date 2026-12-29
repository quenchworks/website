---
date: 2026-12-29
title: "unprobe: find the healthy containers your probes restart"
tags: [tools, images, charts]
summary: "A new tool of ours. It finds containers that their own liveness probe keeps restarting, says why, and gives the probe more time where you opt in. A probe that is right stays as it is."
issue: https://github.com/quenchworks/unprobe/issues/1
---

- **Try it with nothing installed:** `go install github.com/quenchworks/unprobe/src/cmd/unprobe@latest`, then `unprobe top`. It needs only the right to list pods and events.
- **Three causes:** a start that takes too long, a check that runs out of time, and a container that really fails. Only the first two are ever changed.
- **The fix is opt-in** and can be taken back: `unprobe.quench-works.com/widen=true`, later `restore=true`.
- **Few rights:** one Deployment, no node agent, no access to the kubelet.
- Read more on its [page](https://quench-works.com/projects/unprobe/), or install the [chart](https://quench-works.com/charts/unprobe/).

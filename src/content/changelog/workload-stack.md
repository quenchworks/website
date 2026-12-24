---
date: 2026-12-24
title: "New: know when an app keeps crashing"
tags: [charts]
summary: "Kubernetes restarts a broken Pod again and again and tells nobody. workload-stack tells you, with the reason."
issue: https://github.com/quenchworks/charts/issues/136
---

- **It watches every Pod, Deployment, StatefulSet and DaemonSet.** There is nothing to add to your apps.
- **You get the reason, not just "down".** The container keeps crashing, ran out of memory, cannot get its image, misses a Secret, or no node has room for it.
- **It stays quiet when a Pod recovers by itself.** An alert waits 5 minutes. A Deployment gets 15 minutes to finish a rollout. You can change both.
- **One dashboard** lists what is broken now, and every app with how many Pods are wanted and ready.
- **It may list those four kinds, and nothing else.** The release test checks that it cannot read Secrets.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.
- **What it cannot see:** an app that runs but does not work, unless its readiness probe fails.

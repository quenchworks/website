---
date: 2026-12-25
title: "New: know when a change does not reach the cluster"
tags: [charts]
summary: "gitops-health-stack watches Argo CD, Flux and External Secrets and warns you when a merged change is stuck, a source cannot be read or a secret is not updated."
issue: https://github.com/quenchworks/charts/issues/144
---

- **It tells you when a change is stuck.** The old version keeps running, so without an alert nobody notices.
- **It tells you when Git, a registry or a bucket cannot be read.** Flux goes on calling everything else ready then, so an expired token can hide for weeks.
- **It watches the secrets too.** You hear when External Secrets no longer updates one, or cannot reach its store.
- **It notices a controller without a working Pod,** and a Flux object that somebody suspended and forgot.
- **There is nothing to list.** It finds the tools by itself, in every namespace, and shows the state of everything on one dashboard.
- **It cannot read a Secret,** only the objects that these tools write.
- **An Argo CD app without automatic sync may stay out of sync.** Only a failed sync raises an alert.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

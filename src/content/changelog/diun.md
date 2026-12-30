---
date: 2026-12-30
title: "Diun: a message when an image has a new version"
tags: [images, charts]
summary: "New image and chart. Diun reads which images your cluster runs and tells you when a registry has a newer one."
issue: https://github.com/quenchworks/images/issues/376
---

- **[Image](https://quench-works.com/images/diun/) and [chart](https://quench-works.com/charts/diun/)** for Diun 4.34.0. It sends to mail, chat, a webhook and more.
- **It can only read Pods.** Name the namespaces to watch, and the chart gives Diun a Role in each of them and nothing in the rest of the cluster.
- **Passwords in a Secret.** Diun's configuration holds tokens and registry sign-ins, so the chart does not put it in a ConfigMap.
- **One port less.** Diun's own control port has no sign-in. In our image it listens only inside the container.
- **Tested.** A tag in a test registry changes: one message arrives, and none again after a restart.

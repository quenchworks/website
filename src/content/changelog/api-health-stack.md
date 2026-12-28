---
date: 2026-12-27
title: "New: know when the Kubernetes API is in trouble"
tags: [charts]
summary: "api-health-stack tells you when a broken webhook blocks every deploy, an API extension is down, or the Kubernetes API fails or slows down."
issue: https://github.com/quenchworks/charts/issues/148
---

- **One broken webhook can stop every deploy.** Only the person who tried sees the message. This stack tells the whole team, and names the webhook.
- **A webhook that is skipped is trouble too:** requests go through without its check. That has its own alert.
- **A policy that says no on purpose stays quiet.** We tested that with a real Kyverno policy.
- **It also finds** API extensions that are down, server errors, slow answers, and calls to an API that a coming Kubernetes version removes.
- **One dashboard** shows every webhook with its failures and its time, and the deprecated APIs still in use.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

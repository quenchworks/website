---
date: 2026-12-29
title: "Dkron: cron that survives a lost node"
tags: [images, charts]
summary: "New image and chart. Three servers choose a leader that starts jobs on time, and the schedule goes on when one of them dies."
issue: https://github.com/quenchworks/images/issues/356
---

- **[Image](https://quench-works.com/images/dkron/) and [chart](https://quench-works.com/charts/dkron/)** for Dkron 4.2.1: jobs over a web UI or an API, as shell commands, HTTP calls or messages to Kafka, NATS and others.
- **Closed by default.** Dkron has no sign-in, and whoever reaches its API can run commands. The chart lets nobody in until you name who may enter. Your cluster must enforce NetworkPolicies.
- **Two upstream bugs fixed in our image.** After a restart, a server could drop out of the cluster for good while its health check still said that all was well. Dkron itself does not have the fixes yet.
- **Tested the hard way:** the release test crashes the leader, stops all servers at once, crashes all servers at once, and upgrades. Each time the jobs must go on with their history.
- **Agents are optional.** They run the jobs so that the servers do not have to.

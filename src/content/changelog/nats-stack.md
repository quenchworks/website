---
title: "nats-stack: NATS with stream management and metrics in one install"
date: 2026-12-23
summary: "The new nats-stack chart (1.0.2026122300) installs NATS with JetStream, a controller that creates streams and consumers from Kubernetes resources, and a Prometheus exporter, already connected to each other. The release test stores a message, restarts the server and reads the message back. Deleting a Stream resource also deletes its messages on the server. The NATS chart (1.2.2026122300) has a new value, networkPolicy.allowMonitoring: until now its NetworkPolicy also blocked our own metrics exporter. It is off by default, and the stack turns it on."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/106
---

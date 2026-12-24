---
date: 2026-12-25
title: "New: know when messages get stuck"
tags: [charts]
summary: "queue-health-stack watches your Kafka, RabbitMQ and NATS JetStream servers and warns you when messages wait and nobody reads them."
issue: https://github.com/quenchworks/charts/issues/141
---

- **It finds the reader that stopped.** Messages wait, and for 15 minutes none is finished: you get an alert with the name of the queue.
- **It warns when a queue grows too long.** You choose the limit, for all servers or for one.
- **It tells you when RabbitMQ blocks your apps.** Almost out of disk or memory, it holds everyone who publishes, and the apps see no error.
- **A dead server is not hidden.** The NATS exporter keeps repeating the last numbers of a server that is gone. This stack asks every server for proof that it answers.
- **Dead-letter queues can be left out**, so they raise no alert.
- **One dashboard** shows every queue: how many wait, how fast they are finished, and who reads.
- **Install it in the namespace of the servers.** Set `metrics.enabled: true` on our RabbitMQ chart (new in 1.3) and `networkPolicy.allowMonitoring: true` on NATS.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

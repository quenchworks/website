---
date: 2026-12-29
title: "Centrifugo 6.11.0: six security fixes"
tags: [images, charts, security]
summary: "Centrifugo 6.11.0 has six security fixes, all in features that are off by default. Our image and chart are on it. Read the list of changes first if you use Redis, Nats or PostgreSQL."
issue: https://github.com/quenchworks/images/issues/335
---

- **Who should update soon:** you use Nats raw mode, WebSocket compression, WebSocket over HTTP/2, metrics for HTTP handlers, the admin UI, or PostgreSQL with TLS.
- **One node with the memory engine,** the default of our [chart](https://quench-works.com/charts/centrifugo/): upstream says that you most likely need to change nothing.
- **Redis with limited permissions** needs more commands allowed, and **PostgreSQL with `tls.enabled`** now refuses a connection without a valid certificate.
- **PostgreSQL broker or controller:** the tables are updated at the first start, and going back to 6.10 then needs SQL.
- The full list is in [upstream's release notes](https://github.com/centrifugal/centrifugo/releases/tag/v6.11.0).

---
date: 2026-12-25
title: "New: know when a database is in trouble"
tags: [charts]
summary: "database-health-stack watches your PostgreSQL, MySQL, MariaDB, Redis and Valkey servers and warns you before they stop."
issue: https://github.com/quenchworks/charts/issues/140
---

- **It warns before a database refuses work.** Connections almost used up, memory almost full, or transaction IDs running out.
- **It checks every replica.** You get an alert when one falls behind, or gets no changes any more.
- **A lost primary is not hidden.** A PostgreSQL replica without its primary still reports a delay of zero. This stack asks whether it is connected.
- **It finds what blocks others:** a transaction that is open for an hour, and deadlocks.
- **It only reads.** The README has a read-only user for each type of database.
- **One dashboard** shows all of them side by side: state, connections, delay and size.
- **Our database charts let in only their own namespace.** Install the stack there, or set `networkPolicy.allowExternal: true` on the database.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

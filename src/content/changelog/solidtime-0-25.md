---
date: 2026-12-30
title: "Solidtime: time tracking that stays with you"
tags: [images, charts]
summary: "New image and chart. Projects, clients, billable rates and reports on PostgreSQL, with sign-up closed from the start."
issue: https://github.com/quenchworks/images/issues/363
---

- **[Image](https://quench-works.com/images/solidtime/) and [chart](https://quench-works.com/charts/solidtime/)** for Solidtime 0.25.0. PostgreSQL comes with the chart, or you bring your own.
- **Nobody can sign up by themselves.** The first admin is made before the server answers, with a generated password, and invites the others.
- **It reports nothing to its makers.** Solidtime can send the address of your server and its number of users, projects and time entries twice a day. That is off.
- **Tested with real hours.** The release test tracks two billable hours and reads them back after a restart, an upgrade to TLS and a new sign-in.
- **PDF exports need a Gotenberg server.** We do not test them. CSV works without it.

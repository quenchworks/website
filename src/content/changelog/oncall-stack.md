---
title: "oncall-stack: alerts that page the person on call"
date: 2026-12-23
summary: "The new oncall-stack chart (1.0.2026122300) installs Prometheus, Alertmanager, GoAlert with PostgreSQL, and ntfy for the phone. A setup Job connects them, so an alert rule reaches GoAlert without copying keys by hand. Each person then adds their phone once, with a code. GoAlert also pages when Alertmanager falls silent. The release test sends a real alert through all four programs, checks that strangers can neither open alerts nor read pages, and repeats after a restart and an upgrade."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/113
---

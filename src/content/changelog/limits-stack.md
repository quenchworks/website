---
title: "limits-stack: find and fix CPU, memory and storage limits with one chart"
date: 2026-12-23
summary: "The new limits-stack chart (1.0.2026122300) installs three QuenchWorks tools at once. They report containers slowed down by a CPU limit (unthrottle), killed for running out of memory (unoom) or evicted for using too much ephemeral storage (unevict). They change nothing until you annotate a workload; then they remove or raise the limit for you. Each one can be turned off. Its test also found a bug in unoom and unevict: during a slow rollout, pods still running with the old limit could cause a second raise that was not needed. unoom 1.1.2026122300 and unevict 1.0.2026122300 raise a limit once per real shortage; their charts are 1.1.2026122301 and 1.0.2026122300."
tags: [charts, tools]
issue: https://github.com/quenchworks/charts/issues/104
---

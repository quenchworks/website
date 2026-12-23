---
title: "node-maintenance-stack: find problems on nodes and reboot them safely"
date: 2026-12-23
summary: "The new node-maintenance-stack chart (1.0.2026122300) installs three tools together. node-problem-detector reports kernel and runtime problems on each node. kured drains and reboots a node that asks for a reboot, one node at a time. descheduler then moves pods back to it. The release test runs this on a cluster with two workers, with a reboot command that does nothing. By default kured may reboot at any hour, so set kured.rebootDays, kured.startTime and kured.endTime before you use it in production."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/105
---

---
date: 2026-12-24
title: "New: know when a node is in trouble"
tags: [charts]
summary: "A node with a full disk or a hung kernel takes its apps down with it. node-health-stack warns you and shows every node."
issue: https://github.com/quenchworks/charts/issues/137
---

- **It reads the kernel log of every node.** Hung tasks, crashes, disk and memory errors, and a file system that turned read-only.
- **It warns before a node is full.** You get an alert when less than 10% of a disk or 5% of the memory is free. You can change both.
- **It tells you when a node is gone,** when its clock is wrong, or when nothing measures it.
- **Planned work stays quiet.** Cordon a node first, and it raises no "not ready" alert.
- **One dashboard** shows every node with its CPU, memory, fullest disk and uptime.
- **One part runs privileged.** node-problem-detector needs it to read the kernel log. You can turn it off.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

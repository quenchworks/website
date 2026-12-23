---
title: "batch-stack: a shared queue for heavy jobs"
date: 2026-12-23
summary: "The new batch-stack chart (1.0.2026122300) gives each team a quota of CPU, memory and GPUs. Jobs, Ray clusters and training jobs that do not fit wait, and start by themselves when there is room. A team can borrow quota that others leave unused; when the owner needs it back, the borrower's work is stopped and starts again later. It combines Kueue, KubeRay and Kubeflow Trainer. The Kueue chart now also has its controller settings in the values."
tags: [charts, ai]
issue: https://github.com/quenchworks/charts/issues/123
---

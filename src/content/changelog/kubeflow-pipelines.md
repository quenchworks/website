---
date: 2026-12-24
title: "New: Kubeflow Pipelines"
tags: [charts, images]
summary: "Machine learning pipelines on your own cluster, with the database, file storage and workflow engine included."
issue: https://github.com/quenchworks/charts/issues/130
---

- **What it does.** Build pipelines out of containers, run them on demand or on a schedule, and keep a record of every run and artifact. A step whose code and inputs did not change is answered from an earlier run.
- **Why it was on hold.** Kubeflow records its runs in ML Metadata, whose official server carries its own old copies of several libraries. Ours is version 1.22.0, compiled from source against current ones.
- **A patch you should know about.** That version no longer has search filters, and Kubeflow used one. Our driver and launcher images do that filtering themselves. The change is in the recipes.
- **Steps get fewer permissions.** Upstream lets every step read all secrets of the namespace and manage its pods. Ours can use only what Kubeflow itself needs; you can add more.
- **It has no login.** The chart answers inside its namespace only. Put a login in front before you open it.
- **Not included:** v1 pipelines, multi-user mode and PostgreSQL.

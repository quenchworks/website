---
date: 2026-12-29
title: "We reviewed our own work: workflows, start scripts and sign-in"
tags: [images, charts]
summary: "The CVE gate finds known vulnerabilities in packages, but not a weak build workflow or an open sign-in page. So we went through our own workflows, start scripts and charts. Backrest, Dockge and Zoraxy no longer let the first visitor become the admin, and ClickHouse without a password no longer accepts the whole network."
issue: https://github.com/quenchworks/images/issues/353
---

- **[Backrest](https://quench-works.com/charts/backrest/), [Dockge](https://quench-works.com/charts/dockge/) and [Zoraxy](https://quench-works.com/charts/zoraxy/):** the chart now makes the first admin at install, with a generated password in a Secret. Before, whoever opened the page first got that account. An existing account stays as it is.
- **[ClickHouse](https://quench-works.com/images/clickhouse/) image:** without `CLICKHOUSE_PASSWORD`, its superuser accepted every host on the network. Now that user can connect from inside the container only. Our chart always sets a password, so chart users were not affected.
- **Build workflows:** only the job that signs an image can ask for a signing identity, no build leaves its token on disk, and a scanner checks every change to a workflow.
- **Sign-in switched on:** we ran karma, changedetection, AKHQ, Bazarr and Apicurio Registry with their optional sign-in on. Strangers are refused and the health checks still pass.
- **What this was not:** an outside audit. We read the start scripts for how they handle passwords and searched the source patches for weakened checks. If you find something we missed, [tell us](https://github.com/quenchworks/.github/blob/main/SECURITY.md).

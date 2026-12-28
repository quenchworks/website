---
date: 2026-12-29
title: "Upgrade Fider: 0.43.0 is a security release"
tags: [charts, security]
summary: "In 0.42.0 one request without a sign-in could stop the server. The chart 1.2 brings the fixed version."
issue: https://github.com/quenchworks/charts/issues/88
---

- **Upgrade the Fider chart to 1.2.** In 0.42.0 anybody who could reach the server could stop it with one request (GHSA-7xj9-wgwp-hr37).
- **0.42.0 is no longer built,** because it has no fix in its own line.
- **An example `JWT_SECRET` from the documentation of Fider no longer works.** The chart generates its own, so this matters only if you set one yourself. A new one signs everybody out.
- **The upgrade changes the database** at the first start. Back it up first, as always.

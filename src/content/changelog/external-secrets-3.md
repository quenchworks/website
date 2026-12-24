---
date: 2026-12-24
title: "External Secrets 3.0 is off hold"
tags: [charts, images]
summary: "External Secrets Operator 3.0.0 ships without one provider, whose closed-source library has a known CVE."
issue: https://github.com/quenchworks/images/issues/335
---

- **Why it was on hold.** The 1Password SDK provider embeds a library that only 1Password can rebuild, and that library has a known CVE. Our 3.0.0 image is built with every other provider.
- **If you use 1Password:** the Connect provider still works. If you need the SDK provider, stay on the 1.0 chart, which runs 2.15.
- **Before you upgrade the chart:** apply the new CRDs first, because Helm does not update them. The chart's README has the command.
- **Tested as an upgrade.** The release test installs the 2.15 chart, upgrades it, and checks that the same Secret keeps syncing.

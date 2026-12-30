---
date: 2026-12-30
title: "Weblate: translations that go straight to Git"
tags: [images, charts]
summary: "New image and chart. Translators work in the browser, and the result lands in your repository."
issue: https://github.com/quenchworks/images/issues/371
---

- **[Image](https://quench-works.com/images/weblate/) and [chart](https://quench-works.com/charts/weblate/)** for Weblate 2026.12.2, with PostgreSQL and Valkey. Web, worker and scheduler run from one image.
- **Built from source.** Python 3.14 from upstream's lock. The parts written in Rust are rebuilt with newer libraries where the published packages had open advisories.
- **Closed by default.** Nobody can register until you allow it, and the admin password is generated.
- **Tested.** The release test imports a component from Git, translates a string, checks the commit and restarts every Pod.
- **Known.** Pillow has one open advisory of medium severity (CVE-2026-137940) without a fixed release so far.

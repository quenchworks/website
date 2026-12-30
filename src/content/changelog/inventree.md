---
date: 2026-12-30
title: "InvenTree: know what is on the shelf"
tags: [images, charts]
summary: "New image and chart. Parts, stock, suppliers and orders for workshops and makers."
issue: https://github.com/quenchworks/images/issues/373
---

- **[Image](https://quench-works.com/images/inventree/) and [chart](https://quench-works.com/charts/inventree/)** for InvenTree 1.8.0, with PostgreSQL and Valkey. The web server and the background worker run from one image.
- **Files stay private.** Uploaded files and reports open only after sign-in, and they arrive as downloads.
- **Steadier updates.** Upstream's update deletes InvenTree's internal settings. The web server and the worker then race to make them again, and one of them can stop. Our build keeps the settings.
- **Tested.** The release test makes a stock location, prints a PDF report with the worker and restarts every Pod.
- **Known.** Pillow has one open advisory of medium severity (CVE-2026-137940) without a fixed release so far.
- **Good to know.** New installations of 1.8 refuse a user name and password from API clients. Use a token, or [turn passwords on](https://quench-works.com/charts/inventree/).

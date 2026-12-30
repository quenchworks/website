---
date: 2026-12-30
title: "EspoCRM: contacts and sales, without an open installer"
tags: [images, charts]
summary: "New image and chart. A CRM with e-mail, calendars and an API that sets itself up."
issue: https://github.com/quenchworks/images/issues/367
---

- **[Image](https://quench-works.com/images/espocrm/) and [chart](https://quench-works.com/charts/espocrm/)** for EspoCRM 10.1.10. PostgreSQL comes with the chart; your own PostgreSQL, MariaDB or MySQL works too.
- **No web installer.** Upstream's lets the first visitor choose the database and the admin. This image does not contain it: EspoCRM sets itself up before it answers anybody, with a generated admin password.
- **20 flawed PHP packages are fixed.** The lock file of this release names 20 packages with an open advisory. The build raises each one to a fixed version and runs EspoCRM's unit tests on the result.
- **Tested with real records.** The release test reads a contact and a file back after a restart, with TLS, and after an uninstall with a new install.
- **No live updates over WebSocket.** They need a PHP extension that Wolfi does not have. The page asks the server for news instead.

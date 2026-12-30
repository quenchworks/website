---
date: 2026-12-30
title: "GLPI: assets and tickets, without the public passwords"
tags: [images, charts]
summary: "New image and chart. IT asset management with a help desk that sets itself up."
issue: https://github.com/quenchworks/images/issues/368
---

- **[Image](https://quench-works.com/images/glpi/) and [chart](https://quench-works.com/charts/glpi/)** for GLPI 12.0.3. MariaDB comes with the chart; your own MariaDB or MySQL works too.
- **None of the public passwords.** GLPI ships with four accounts whose passwords are in its documentation. Here the admin gets a generated one, and the other three are turned off.
- **No web installer.** GLPI sets itself up before it answers anybody. An install that was cut off halfway starts again by itself.
- **23 flawed PHP packages are fixed.** GLPI also patches its HTTP client to keep requests out of private networks. That patch did not fit the fixed version, so the build carries an adapted one and stops if it ever fails to apply.
- **Tested with real records.** The release test reads a computer and a document back after a restart, with TLS, and after an uninstall with a new install.

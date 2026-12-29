---
date: 2026-12-30
title: "Apache Answer: questions and answers for your team"
tags: [images, charts]
summary: "New image and chart. A question and answer site with votes, tags and search, with PostgreSQL included."
issue: https://github.com/quenchworks/images/issues/358
---

- **[Image](https://quench-works.com/images/answer/) and [chart](https://quench-works.com/charts/answer/)** for Apache Answer 2.0.4.
- **The web installer never opens.** Upstream opens it when an unattended install fails, and its first visitor becomes the admin. Ours stops with an error and tries again.
- **Newer libraries than upstream.** The web app uses current releases of i18next, axios, React Router and lodash, because the ones in the release have open security advisories.
- **A changed database password arrives.** The chart writes the config file at every start, also with quotes, spaces or backslashes in the password.
- **Tested with real questions.** The release test asks, answers and uploads a picture. It reads all of them again after a restart, a lost database, an upgrade, and an uninstall with a new install.

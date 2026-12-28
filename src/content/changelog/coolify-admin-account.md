---
date: 2026-12-28
title: "Coolify: check who your admin is"
tags: [charts, security]
summary: "Our Coolify chart never created the admin account that it promised, so the first person who opened the page could register as admin. Upgrade to 1.5 and set your e-mail address."
issue: https://github.com/quenchworks/charts/issues/159
---

- **What was wrong.** Coolify refused the name, the password and the default address that the chart sent, and wrote it only to its log. The page then offers the first visitor to register as admin.
- **What to do.** Open Coolify and check that the admin is you. If nobody has registered yet, upgrade and set `app.rootUser.email` to your address. The account is there after the restart, and registration is closed.
- **Use a real address.** Coolify looks up the mail server of the domain and refuses one that has none.
- **Generated passwords for the bundled PostgreSQL and Redis** in new installs. An upgrade keeps the ones that you have, and `helm status <release>` warns when it is still the old known one.
- **We test it now.** Every release of the chart signs in as the admin.

---
date: 2026-12-28
title: "New stack: Karakeep with single sign-on"
tags: [charts]
summary: "Links, notes and saved pages with full-text search in Karakeep, and Keycloak for the sign-in, connected after one install."
issue: https://github.com/quenchworks/charts/issues/163
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **No passwords in Karakeep.** Its page goes straight to Keycloak, and an account appears at the first sign-in.
- **Sign in before you add people.** The first person who signs in is the admin.
- **Everybody has their own bookmarks.** Apps and the browser extension use an API key.
- **When somebody leaves,** switch the account off in Keycloak and delete the person in Karakeep. That deletes the bookmarks too; without it an open session goes on.
- **The Karakeep chart alone** accepts Helm templates in `url` and `settings` now.

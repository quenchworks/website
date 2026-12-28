---
date: 2026-12-28
title: "New stack: BookStack with single sign-on"
tags: [charts]
summary: "A team wiki, and Keycloak for the sign-in, connected after one install. Groups in Keycloak decide who reads, who writes and who is an admin."
issue: https://github.com/quenchworks/charts/issues/158
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **Groups decide.** Everybody new can read. Put people into `editor` to let them write, or into `admin` for the settings. It applies at their next sign-in.
- **No known password.** The password form of BookStack is off, and with it the first account `admin@admin.com`.
- **Your own certificate authority works too,** also in the BookStack chart alone, with `trustedCA.existingSecret`.
- **When somebody leaves,** switch the account off in Keycloak and delete the person in BookStack. An open session otherwise lasts until it has been unused for two hours.

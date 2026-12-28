---
date: 2026-12-28
title: "New stack: Mealie with single sign-on"
tags: [charts]
summary: "Recipes, meal plans and shopping lists in Mealie, and Keycloak for the sign-in, connected after one install. A group in Keycloak decides who is an admin."
issue: https://github.com/quenchworks/charts/issues/162
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password.
- **Nobody signs up in Mealie.** Its page goes straight to Keycloak, and an account appears at the first sign-in.
- **One household to start with.** Everybody new sees the same recipes. An admin can move people to other households.
- **The group `admin` in Keycloak makes an admin,** checked at every sign-in.
- **When somebody leaves,** switch the account off in Keycloak and delete the person in Mealie. Without the second step an open session goes on.
- **The Mealie chart alone** accepts Helm templates in `settings` now, so your own umbrella chart can fill in the address.

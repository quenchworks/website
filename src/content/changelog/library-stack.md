---
date: 2026-12-29
title: "New stack: your books and comics with single sign-on"
tags: [charts]
summary: "Kavita, a reading server for books, comics and manga, and Keycloak for the sign-in, connected after one install. Roles in Keycloak decide who sees which library. The Kavita chart can now use your own sign-in provider too."
issue: https://github.com/quenchworks/charts/issues/174
---

- **One install connects both.** Set two addresses, your e-mail address and the volume with your books, and sign in with the generated password. You are the admin of Kavita.
- **Roles in Keycloak give the libraries.** Make the role `library-Comics` and give it to everybody or to a few people. Until then a new person sees no library.
- **When somebody leaves,** switch the account off in Keycloak. An open session ends within a few minutes. Delete the person in Kavita too, because reader apps use a key of their own.
- **Kavita starts when Keycloak is away,** and the admin has a password for that case.
- **New in the Kavita chart 1.2:** `openid.*` sets up any provider that speaks OpenID Connect over https.

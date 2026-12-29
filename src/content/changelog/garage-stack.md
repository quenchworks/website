---
date: 2026-12-29
title: "New stack: a log for your vehicles with single sign-on"
tags: [charts]
summary: "LubeLogger, a log for the service, fuel and costs of your vehicles, and Keycloak for the sign-in, connected after one install. The LubeLogger chart also asks for a login on new installs now."
issue: https://github.com/quenchworks/charts/issues/175
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You are the admin of LubeLogger.
- **Vehicles are private.** A new person chooses a name at the first sign-in and sees only their own vehicles.
- **Only the admin changes e-mail addresses.** LubeLogger knows people by their address, so in this Keycloak nobody can take the address of somebody else.
- **When Keycloak is away,** open sessions go on, and the admin has a password of their own.
- **New in the LubeLogger chart 1.1:** new installs ask for a login, with a generated password in a Secret. Until now LubeLogger was open to everybody who could reach it. An upgrade changes nothing by itself: set `auth.password` to turn the login on, or check that you have one in LubeLogger's settings.

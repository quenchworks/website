---
date: 2026-12-29
title: "New stack: remote desktops in the browser with single sign-on"
tags: [charts, images]
summary: "Guacamole for RDP, VNC, SSH and telnet in the browser, and Keycloak for the sign-in, connected after one install. The Guacamole image now carries the project's own OpenID extension, for your provider too."
issue: https://github.com/quenchworks/charts/issues/172
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You are the admin of Guacamole.
- **Groups in Keycloak decide who sees which machine.** Make a group with the same name in Guacamole and mark its connections.
- **When somebody leaves,** switch the account off in Keycloak. An open Guacamole session does not ask again, and the README says how to end it at once.
- **New in the Guacamole chart 1.2:** the image loads the OpenID extension when `OPENID_CLIENT_ID` is set, and `admin.username` names the admin at the first install.
- **The bare address works.** It leads to `/guacamole/` instead of an error page.

---
date: 2026-12-28
title: "New stack: Penpot with single sign-on"
tags: [charts]
summary: "Penpot for the designs and Keycloak for the sign-in, connected after one install. Only people with an account in Keycloak get in."
issue: https://github.com/quenchworks/charts/issues/154
---

- **One install connects both.** Before, somebody had to make a client in Keycloak, copy its secret into Penpot, and allow Penpot to contact a server with a private address.
- **Penpot's own registration and password form are off.** You add people in Keycloak.
- **The order does not matter.** The sign-in works when Penpot starts before Keycloak, and with a certificate of your own authority.
- **A fix in the Penpot chart, 1.1:** your own flags now replace the ones that the chart sets. Before, `disable-login-with-password` had no reliable effect. If you use it, please upgrade.
- **Still missing:** export to PNG, SVG and PDF.

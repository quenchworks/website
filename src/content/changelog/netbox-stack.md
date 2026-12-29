---
date: 2026-12-29
title: "New stack: NetBox with single sign-on, and a JSON library fix in seven images"
tags: [charts, images, security]
summary: "Your networks, addresses, racks and devices in NetBox, and Keycloak for the sign-in, connected after one install. Seven Java images get the fix for CVE-2026-9563. LibreSpeed behind an Ingress needs a new setting."
issue: https://github.com/quenchworks/charts/issues/171
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You are a superuser of NetBox.
- **A new person reads nothing** until you give their group the right to. NetBox starts without Keycloak, and its own account `admin` still works then.
- **New in the NetBox chart 1.5:** `externalAdmin` makes a superuser who signs in with OpenID Connect, for your own provider too.
- **CVE-2026-9563 fixed** in Keycloak 26.7, OpenSearch, Graylog, the three DataHub images and the Wazuh indexer: the JSON library Parsson could use up memory or processor time on a crafted document.
- **LibreSpeed 1.1.7 trusts no proxy by default.** Behind an Ingress, set `trustedProxies` to the range of your Pods, or every visitor shows up with the address of the Ingress controller.

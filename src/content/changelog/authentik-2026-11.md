---
date: 2026-12-29
title: "authentik 2026.11: set the Base URL before you upgrade"
tags: [charts]
summary: "authentik 2026.11 does not start on an instance that is already set up but has no Base URL. Chart 1.6.2026122901 has a value for it, config.baseUrl. Use that version, not 1.6.2026122900. If you use remote access (RAC), review your providers after the upgrade."
issue: https://github.com/quenchworks/charts/issues/88
---

- **Set `config.baseUrl`** to the address people open, for example `https://auth.example.com`. When it is empty, the chart uses the first ingress host. authentik saves the address once and never overwrites one that is already set.
- **Check first:** in the admin interface, open System > Settings and see whether Base URL has a value. If it does, the upgrade needs nothing from you.
- **Our mistake:** 1.6.2026122900 went out without this value, and its test never finished the first setup, so it did not notice. The upgrade test of our zero-trust stack did. The test of the authentik chart now finishes the setup too.
- **Remote access (RAC):** the upgrade turns RAC endpoints into devices, and a provider can then reach every device whose policies allow it. Review the providers and limit them with device access groups.
- **Several tenants:** 2026.11 removes multi-tenancy and stops the upgrade when extra tenants exist. Read the [release notes](https://docs.goauthentik.io/releases/2026.11/) first.

---
date: 2026-12-29
title: "New stack: error tracking with single sign-on"
tags: [charts]
summary: "GlitchTip for the errors of your apps, sent with the SDKs of Sentry, and Keycloak for the sign-in, connected after one install. The GlitchTip chart can now set up your own sign-in provider too."
issue: https://github.com/quenchworks/charts/issues/173
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You own the organization in GlitchTip.
- **Nobody signs up on their own.** Everybody with an account in the Keycloak realm joins your organization as a member. You give out more rights in GlitchTip.
- **Errors keep coming in when Keycloak is away.** GlitchTip starts without it, and the owner has a password for that case.
- **When somebody leaves,** switch the account off in Keycloak and remove the person in GlitchTip. An open session does not ask Keycloak again.
- **New in the GlitchTip chart 1.6:** `openid.*` writes the sign-in provider into the database before GlitchTip answers. Before, you added it by hand in the admin pages.

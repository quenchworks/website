---
date: 2026-12-29
title: "New stack: Traccar with single sign-on"
tags: [charts]
summary: "Vehicles, phones and other GPS trackers on a live map in Traccar, and Keycloak for the sign-in, connected after one install."
issue: https://github.com/quenchworks/charts/issues/169
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You are the admin of Traccar.
- **Phones send over https.** Set the Traccar Client app to `/trackers` at the address of Traccar. It uses the same certificate.
- **GPS trackers in vehicles** need their own ports. The README shows how to open them.
- **A new person sees nothing at first.** You share each device with the people who may see it.
- **When somebody leaves,** switch the account off in Keycloak and delete the person in Traccar. Without that, an access token of that person goes on working.

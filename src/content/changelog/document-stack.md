---
date: 2026-12-28
title: "New stack: Paperless-ngx with single sign-on"
tags: [charts]
summary: "Paperless-ngx for scanned documents and Keycloak for the sign-in, connected after one install. A group in Keycloak decides who is an admin."
issue: https://github.com/quenchworks/charts/issues/155
---

- **One install connects both.** Before, somebody had to make a client in Keycloak and copy its secret into a line of JSON for Paperless-ngx.
- **Groups decide, at every sign-in.** Whoever is in `paperless-admins` is an admin. Take a person out of the group, and they are no admin after the next sign-in.
- **The page offers Keycloak only.** The local admin still works for the API and for `/admin/`, for the day when Keycloak is down.
- **Two fixes in the Paperless-ngx chart, 1.8.2026122800.** With `PAPERLESS_URL` set, the Pod restarted again and again, because Paperless-ngx refused the health check. And text files could not be imported. Please upgrade.
- **More languages:** the Paperless-ngx image now reads scans in Arabic, French, German, Italian and Spanish too. Set `PAPERLESS_OCR_LANGUAGE`, for example `eng+ara`.

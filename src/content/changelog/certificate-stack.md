---
date: 2026-12-24
title: "New: know before a certificate expires"
tags: [charts]
summary: "certificate-stack reads the TLS certificate each of your sites really serves and warns you two weeks before it ends."
issue: https://github.com/quenchworks/charts/issues/135
---

- **It finds your sites by itself.** Every host of an Ingress with TLS is checked. Add other addresses, such as a mail server, in one list.
- **Three alerts for your certificates.** Fewer than 14 days left, expired, or no TLS connection. You can change the limits. A fourth alert tells you when the checks themselves stop.
- **It looks at the site, not at the Secret.** So it also warns when a new certificate exists but the server still uses the old one.
- **It may list Ingresses, and nothing else.** The release test checks that it cannot read Secrets.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.
- **What it does not check:** whether browsers trust the certificate, and hosts of the Gateway API unless you list them.

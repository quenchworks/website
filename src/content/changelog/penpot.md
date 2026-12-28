---
date: 2026-12-28
title: "New: Penpot, design in the browser with your team"
tags: [images, charts]
summary: "Penpot is an open-source alternative to Figma that you run yourself. Two images built from source, and a chart that sets it all up."
issue: https://github.com/quenchworks/images/issues/333
---

- **Design and prototype in the browser, together.** Penpot is an open-source alternative to Figma, and your files stay on your own server.
- **Two images, built from source:** the backend, and the web app with its WebAssembly renderer. Both run without root rights on a read-only file system.
- **One chart sets it up,** with PostgreSQL, Valkey and a volume for uploads. Create your account first, then close the registration.
- **We tested it like a person would:** sign up, sign in, make a file, upload an image, restart, upgrade. We also opened the editor in a real browser.
- **What does not work yet: export to PNG, SVG and PDF.** Penpot needs a separate service with Chromium for it. The Chromium that we can build from has open CVEs, so we do not ship it.

---
date: 2026-12-23
title: "The changelog, easier to follow"
tags: [website, security]
summary: "Each change is now one line that opens, grouped by day, with a filter. A new docs page explains how to read a security report."
---

- **Changelog.** Filter by charts, images, security or website. Entries that need something from you before an upgrade are marked. Every entry has its own link.
- **Read a security report.** A new docs page explains CVE, grade, digest, SBOM and VEX, and what to do about an open CVE. Image pages link to it.
- **Image pages.** The page says what to do when CVEs are open, and when a CVE ruled out for one package is still open through another.
- **Use your own image.** The form asks for a digest or a tag, keeps invalid values out of the command, and refuses the root user.
- **Chart values.** A setting that stands alone is shown at once, with nothing to open. The page says when the chart generates a password for you.
- **Fixed in the docs.** They said charts refuse a tag. A tag works for your own image when image.digest is empty; on its own it is ignored.

---
date: 2026-12-23
title: "Corrected facts and tested build guides"
tags: [website]
summary: "Several statements on this site were wrong. They are fixed, and the build now tests most of them."
---
- **Image digests.** The pinned pull command on some image pages showed the digest of a helper image or an older build. Each version page now shows its own digest.
- **Users.** Pages said every image runs as uid 1001. The page now shows the user the image is configured with. A few images that manage the host run as root, and say so.
- **CVE counts.** A CVE used to count once for every file that carried the package. It now counts once per image, from the next nightly scan. Grades do not change.
- **Older chart versions** no longer show the grade of the newest one.
- **Build guides.** The Dockerfiles for Node, Python, PHP, Rust and other languages called tools the images do not have. All of them were rewritten and are built and run against a sample app on the published images. The npm page needs a Node image fix that is still being released.
- **Chart values.** Each chart page lists every setting with its default. The Bitnami guide named the wrong storage key for databases.
- **Docs.** Version numbers come from the catalog, links are underlined, and long pages have an outline.

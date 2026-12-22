---
title: "Fixed: Gitea and Forgejo rejected every git push"
date: 2026-12-22
summary: "Our Gitea and Forgejo images did not ship shell tools that git hooks need, so every push was rejected and creating a repository with a README failed. Gitness could not create a repository at all. All three images are fixed, and so are the Gitea, Forgejo and dev-platform-stack charts: upgrade to the newest version. The tests only checked that the web page opened. They now create a repository, clone it and push to it. The same day, the Gitea chart moved to 28.5.0. Read its README first: Gitea 28 deletes Actions runs older than 400 days and blocks webhooks to private addresses unless you allow them. Matomo 6.0.1 is out too, and its image now refreshes the release's own config files, which an upgraded install used to keep from the old version. KrakenD 3 needs version 4 in its config, and Argo Workflows 4.1 needs its CRDs applied before the upgrade."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/338
---

---
date: 2026-12-24
title: "New: Fider, Kavita, Jellyfin and Rundeck"
tags: [charts, images]
summary: "Four apps we had on hold now have an image and a chart: feedback and voting, a comics and ebook reader, a media server, and runbook automation."
---

- **Fider 0.42.0.** Collect ideas and let people vote on them. It was on hold because it renders pages with a 2023 copy of the V8 engine. Our build uses a maintained fork with a current V8.
- **Kavita 0.9.2.** Read comics, manga and ebooks in the browser. It was on hold for three CVEs in AutoMapper. They need a type map that can reach itself; Kavita has none, and the build checks that again for every version.
- **Jellyfin 12.4.** Stream your movies, music and shows. It was on hold because its image library came as an old binary. We now build that library from source.
- **Rundeck 6.4.1.** Run scripts and commands on your servers, on demand or on a schedule. Upstream starts with the logins admin:admin and user:user and shows a thread dump to anyone. Ours starts with one generated password, encrypts stored keys and keeps those pages closed.
- **The administrator account.** Kavita and Jellyfin make the first person who opens them the administrator. These charts create the account at install, with a generated password.
- **Before you put Jellyfin online:** anyone who knows a video's ID can fetch that video without signing in. This is how Jellyfin works, and the chart cannot switch it off. The README says what to do.

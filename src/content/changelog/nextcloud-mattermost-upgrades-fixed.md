---
title: "Fixed: upgrading the Nextcloud and Mattermost charts"
date: 2026-12-22
summary: "Upgrading these two charts did not work. Nextcloud stayed on \"update needed\", because the chart never ran the database upgrade. Mattermost refused helm upgrade with an error about volumeClaimTemplates. Both are fixed in the new versions, for existing installs too: back up, then upgrade. If you deploy Mattermost with Argo CD, read the chart README first, because it needs one extra step. The release tests now install the published chart, write data, upgrade it and read the data back. New versions today: Nextcloud 35, Mattermost 12, Koel 10, Tyk 5.17 and Glances 5. Read the README of each chart before you upgrade: Mattermost 12 needs PostgreSQL 15 or newer, and the Glances API moved to /api/5."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---

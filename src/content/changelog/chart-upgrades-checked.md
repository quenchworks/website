---
title: "Fixed: chart upgrades that a new install did not show"
date: 2026-12-23
summary: "From 13 to 22 December many charts moved to a new application version with an install test only. We then took 170 charts as they were on 13 December and tried to upgrade each one. Four apps did not come back: Keycloak, SonarQube, Leantime and JupyterHub. Fixed versions: keycloak 1.4.2026122201, sonarqube 1.3.2026122201, leantime and jupyterhub 1.2.2026122201, and the stacks that bundle them: identity-stack 1.6.2026122201, secrets-stack 1.7.2026122201 and ml-stack 1.8.2026122201. The Matomo chart did not start with its default storage settings, and after an upgrade from Matomo 5 to 6 the new pod never became ready; 1.3.2026122301 fixes both. The update to 6 also needs one command, console core:update, which is in the README. Meilisearch needs upgradeDatabase=true, as its README says. After a SonarQube upgrade, open /setup to start the database migration. A pass means that the server starts on its old data, not that every feature was tried, so back up first. Not tested: mesh-stack and the MongoDB and MySQL exporters. DocumentDB 1.3 is also out, with an upgrade test from 0.114."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/101
---

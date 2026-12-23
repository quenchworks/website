---
title: "workspace-stack: files and tasks with one sign-in"
date: 2026-12-23
summary: "The new workspace-stack chart (1.0.2026122300) installs ownCloud Infinite Scale for files and Vikunja for tasks. People sign in to Vikunja with their oCIS account, so you manage users in one place and need no separate identity provider or database server. The release test makes a user in oCIS, signs in to Vikunja through oCIS's login form, and checks that sign-up, password logins and made-up codes are refused. The ocis chart (1.2) gained configSecret for this, so your own applications can sign in through oCIS too."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/114
---

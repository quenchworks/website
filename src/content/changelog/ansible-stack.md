---
date: 2026-12-29
title: "New stack: Semaphore with single sign-on, and a fix for Bash and OpenTofu tasks"
tags: [charts, images]
summary: "Ansible, OpenTofu and scripts from the browser in Semaphore, and Keycloak for the sign-in, connected after one install. If you already run our Semaphore, update it: Bash and OpenTofu templates failed before."
issue: https://github.com/quenchworks/charts/issues/170
---

- **One install connects both.** Set two addresses and your e-mail address, and sign in with the generated password. You are an admin of Semaphore.
- **A new person sees no project** until you add them. As a task runner they start tasks and change nothing.
- **Semaphore starts without Keycloak,** and its own account `admin` still works then.
- **Fixed in the Semaphore image and chart 1.3:** Bash and OpenTofu templates failed, because the image had neither program. Plays on `localhost` failed too, because the home folder was read-only. The release test now runs a playbook, a script and an OpenTofu configuration.
- **No Terraform program:** its licence is not open source. Choose an OpenTofu template instead.

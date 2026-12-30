---
date: 2026-12-30
title: "OliveTin: buttons instead of a shell"
tags: [images, charts]
summary: "New image and chart. A web page with buttons that run the commands you chose."
issue: https://github.com/quenchworks/images/issues/374
---

- **[Image](https://quench-works.com/images/olivetin/) and [chart](https://quench-works.com/charts/olivetin/)** for OliveTin 3000.24.3. You write the commands, other people press the buttons.
- **Everybody signs in.** Upstream lets guests run every action unless you change that. Our image and chart start closed, and without a password nobody gets in.
- **Buttons for Kubernetes.** The chart can give the commands exactly the rights that you list, for example to restart one Deployment.
- **The history stays.** Past runs and open sessions are on a volume and survive a restart.
- **Tested.** The release test presses a button that restarts a Deployment, and checks that a guest, a wrong password and a command without the right are refused.

---
date: 2026-12-30
title: "Our scan missed flaws in PHP packages"
tags: [security, images]
summary: "49 of 75 PHP images had flaws that our scanner does not list. The rebuilds are going out now, and the nightly scan looks in a second place."
issue: https://github.com/quenchworks/images/issues/364
---

- **What was wrong.** Trivy, our scanner, lists a flaw in a PHP package only after GitHub has reviewed it. The PHP package registry, Packagist, also lists those that a project published on its own page. So our reports showed fewer open findings than there were.
- **How much.** We compared 75 published PHP images with Packagist. 49 of them had at least one such finding.
- **The worst one** was in our Snipe-IT image: a [flaw in Livewire](https://github.com/livewire/livewire/security/advisories/GHSA-cj62-77f8-5j8p) that lets an attacker run code on the server. The rebuilt image has the fixed version. If you run Snipe-IT from us, pull it again now.
- **What changes.** The builds of these images now ask Packagist and raise every affected package as far as the app allows. The nightly scan asks it too, so the grades of some images will drop. Those grades are the correct ones.
- **What stays open.** Some apps do not allow the fixed version of a package yet. The security report lists those findings.

---
date: 2026-12-27
title: "New: alerts from a promise, not from a guess"
tags: [charts]
summary: "Tell slo-stack how often each service must work, for example 99.9% over 30 days. It warns you when failures use up what you can afford, and shows how much is left."
issue: https://github.com/quenchworks/charts/issues/145
---

- **One entry per service:** a name, a percentage and two Prometheus queries, one for the failed requests and one for all of them. The README has examples to copy, also for slow answers.
- **Two speeds.** `BudgetBurnsFast` means look now. `BudgetBurnsSlowly` means plan a repair for this week. Both use the multi-burn-rate method of the Google SRE workbook.
- **It stops soon after the repair.** Every alert also checks a short window, so an old failure does not keep it going.
- **It notices an objective that is not measured,** because the service is gone or the query is wrong.
- **One dashboard** shows target, success, budget left and burn rate of every objective.
- **Your metrics, from where they are:** annotated Pods are found by themselves, and it can read from a Prometheus that you already have.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.

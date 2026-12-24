---
date: 2026-12-24
title: "New: know when a scheduled job did not run"
tags: [charts]
summary: "cronjob-stack watches every CronJob in the cluster and tells you when one fails, starts late, runs too long or stays suspended."
issue: https://github.com/quenchworks/charts/issues/131
---

- **Four alerts for your jobs.** The last run failed, a run did not start on time, a run has been going for too long, or a CronJob was left suspended. A fifth alert tells you when the stack itself gets no data.
- **One dashboard.** For each CronJob: the last good run, the last start and the next one.
- **It may read CronJobs and Jobs, and nothing else.** The release test checks that it cannot read Pods or Secrets.
- **Add your Slack or e-mail address.** Nobody is told until you do. The README has an example.
- **To leave a job out,** label it `cronjob-stack/alerts=off`.
- **What it cannot see:** a script that hides its error and ends with exit code 0 counts as a good run.

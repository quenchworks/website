---
title: "27 charts now restart when their configuration changes"
date: 2026-12-23
summary: "In 27 charts, helm upgrade with a new configuration reported success while the app kept running with the old one, until something else restarted it. Among them are Valkey, Redis, RabbitMQ, Authelia, Envoy and Airflow. Their pods now restart when the configuration changes, and only then. If you changed a setting before and saw no effect, it takes effect with this upgrade. A new check stops a chart with the same fault."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/117
---

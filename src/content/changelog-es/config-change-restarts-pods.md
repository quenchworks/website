---
title: "27 charts se reinician ahora cuando cambia su configuración"
date: 2026-12-23
summary: "En 27 charts, helm upgrade con una configuración nueva terminaba bien mientras la app seguía con la anterior, hasta que otra cosa la reiniciara. Entre ellos están Valkey, Redis, RabbitMQ, Authelia, Envoy y Airflow. Ahora sus pods se reinician cuando cambia la configuración, y solo entonces. Si cambiaste un ajuste antes y no viste ningún efecto, se aplicará con esta actualización. Una nueva comprobación detiene cualquier chart con el mismo fallo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/117
---

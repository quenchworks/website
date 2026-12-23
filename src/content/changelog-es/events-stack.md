---
title: "events-stack: los eventos del clúster, guardados 30 días"
date: 2026-12-23
summary: "El nuevo chart events-stack (1.0.2026122300) conserva los eventos de Kubernetes, que el propio clúster borra al cabo de una hora. Fluent Bit los lee, Loki los guarda 30 días y un panel de Grafana muestra qué falló por namespace y objeto. Si Loki está caído, los eventos esperan en un volumen y se envían después. Quien pueda iniciar sesión en Grafana ve los eventos de todos los namespaces. Instálalo una sola vez por clúster."
tags: [charts, observability]
issue: https://github.com/quenchworks/charts/issues/125
---

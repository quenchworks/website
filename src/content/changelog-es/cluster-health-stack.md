---
title: "Nuevo: las alertas de seis stacks en un solo chart"
date: 2026-12-28
summary: "cluster-health-stack reúne las 34 alertas y los paneles de seis de nuestros stacks: apps, CronJobs, escalado, volúmenes, nodos y la API de Kubernetes. Pide 712 MiB de memoria; los seis por separado piden 3784 MiB, porque cada uno trae su propio Prometheus, Alertmanager y Grafana. Indicas tu Slack o correo una sola vez, y nadie recibe avisos hasta que lo hagas. Cada grupo se puede desactivar y tiene los mismos límites que su stack. Una comprobación hace fallar nuestra compilación si las reglas dejan de ser iguales. El README explica cómo cambiar desde los stacks separados."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/151
---

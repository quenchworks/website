---
title: "Nuevo: entérate cuando tu propia monitorización se ha parado"
date: 2026-12-28
summary: "Cuando Prometheus se para, todas sus alertas se paran con él y nadie avisa. monitoring-health-stack es una segunda monitorización, pequeña, que vigila la que ya tienes. Avisa cuando un servidor está caído, cuando una regla falla, cuando una alerta no llega a Alertmanager, cuando un mensaje no se puede enviar, cuando se rechaza una configuración nueva y cuando el disco está lleno. También envía una señal periódica a una dirección fuera del clúster: si deja de llegar, el clúster o esta monitorización está caído. No vigila nada ni avisa a nadie hasta que indiques tus servidores y tu Slack o correo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/149
---

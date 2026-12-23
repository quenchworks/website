---
title: "APISIX Ingress Controller 2.3.0: léelo antes de actualizar"
date: 2026-12-23
summary: "Los charts apisix-ingress-controller (1.1.2026122300) y apisix-hybrid-stack (1.7.2026122300) pasan al controlador 2.3.0 con adc 0.33.1. Aplica los nuevos CRD antes de actualizar; los README incluyen el comando. Tus rutas reciben nombres nuevos en APISIX una sola vez. Probamos la actualización desde 2.2.0: la ruta cambió de nombre, no se duplicó y respondió después. Quedan dos límites: elimina la GatewayClass antes de desinstalar, o la desinstalación se queda bloqueada, y un Ingress normal todavía necesita activada la compatibilidad con Gateway API."
tags: [charts, images]
action: true
issue: https://github.com/quenchworks/images/issues/342
---

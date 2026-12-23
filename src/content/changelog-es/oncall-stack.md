---
title: "oncall-stack: alertas que avisan a la persona de guardia"
date: 2026-12-23
summary: "El nuevo chart oncall-stack (1.0.2026122300) instala Prometheus, Alertmanager, GoAlert con PostgreSQL y ntfy para el teléfono. Un Job de configuración los conecta, así que una regla de alerta llega a GoAlert sin copiar claves a mano. Después, cada persona añade su teléfono una vez, con un código. GoAlert también avisa cuando Alertmanager deja de responder. La prueba de publicación envía una alerta real por los cuatro programas, comprueba que un desconocido no puede abrir alertas ni leer avisos, y lo repite después de un reinicio y una actualización."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/113
---

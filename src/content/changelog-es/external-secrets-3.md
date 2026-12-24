---
title: "External Secrets 3.0 ya no está en espera"
date: 2026-12-24
summary: "External Secrets Operator 3.0.0 se publica sin el proveedor 1Password SDK, porque su biblioteca de código cerrado tiene un CVE conocido que solo 1Password puede corregir. El proveedor 1Password Connect sigue funcionando. Aplica los nuevos CRD antes de actualizar el chart, porque Helm no los actualiza. La prueba de publicación actualiza desde 2.15 y comprueba que el mismo Secret se sigue sincronizando."
tags: [charts, images]
issue: https://github.com/quenchworks/images/issues/335
---

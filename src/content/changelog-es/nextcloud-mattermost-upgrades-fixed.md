---
title: "Corregido: la actualización de los charts de Nextcloud y Mattermost"
date: 2026-12-22
summary: "Actualizar estos dos charts no funcionaba. Nextcloud se quedaba en «actualización necesaria», porque el chart nunca ejecutaba la actualización de la base de datos. Mattermost rechazaba helm upgrade con un error sobre volumeClaimTemplates. Las versiones nuevas corrigen ambos, también en instalaciones existentes: haz una copia de seguridad y actualiza. Si despliegas Mattermost con Argo CD, lee antes el README del chart, porque necesita un paso más. Las pruebas de publicación ahora instalan el chart publicado, escriben datos, lo actualizan y vuelven a leer los datos. Versiones nuevas de hoy: Nextcloud 35, Mattermost 12, Koel 10, Tyk 5.17 y Glances 5. Lee el README de cada chart antes de actualizar: Mattermost 12 necesita PostgreSQL 15 o posterior, y la API de Glances pasó a /api/5."
tags: [charts]
action: true
issue: https://github.com/quenchworks/charts/issues/88
---

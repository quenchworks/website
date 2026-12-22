---
title: "Corregido: la actualización del chart de TimescaleDB desde 2.30.2"
date: 2026-12-22
summary: "TimescaleDB pasó de 2.30.2 a 2.32.3 en el chart 1.1.2026121500, el 15 de diciembre. Después de esa actualización fallaban todas las consultas en una base de datos creada con 2.30.2, porque su extensión no se actualizaba. Los datos no se perdían. El chart 1.2.2026122202 actualiza la extensión por sí solo, y su prueba de publicación actualiza una base de datos 2.30.2 real, con un solo servidor y en alta disponibilidad. Haz antes una copia de seguridad y cuenta con que las consultas fallen un momento durante la actualización. El README del chart incluye un comando de reparación manual. Una versión anterior de esta nota decía que la corrección estaba probada antes de que lo estuviera. Versiones nuevas de hoy: OpenLDAP 2.7, Gravitee 4.14, Dragonfly 2.2, Mastodon 5 y Kuma 3."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---

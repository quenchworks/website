---
title: "Chart de TimescaleDB: espera antes de actualizar desde 2.30.2"
date: 2026-12-22
summary: "Corrección: una versión anterior de esta nota decía que esta actualización estaba corregida y probada. No era así. TimescaleDB pasó de 2.30.2 a 2.32.3 en el chart 1.1.2026121500, el 15 de diciembre. El chart 1.2.2026122201 añade una tarea que actualiza la extensión después de cada helm upgrade, pero nuestra prueba no partió de 2.30.2. Si tu base de datos se creó con el chart 1.0.2026121400 o anterior, espera el resultado en la incidencia enlazada. Versiones nuevas de hoy: OpenLDAP 2.7, Gravitee 4.14, Dragonfly 2.2, Mastodon 5 y Kuma 3. Haz una copia de seguridad y lee el README de cada chart antes de actualizar."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---

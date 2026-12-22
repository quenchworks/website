---
title: "Corregido: la actualización del chart de TimescaleDB"
date: 2026-12-22
summary: "El chart 1.2.2026122200 pasó TimescaleDB de 2.30.2 a 2.32.3, pero una base de datos creada con la versión anterior no puede ejecutar consultas hasta que se actualiza su extensión. La actualización no cambia tus datos. El chart 1.2.2026122201 actualiza la extensión por sí solo después de cada helm upgrade. Para reparar una base de datos a mano, ejecuta esto como primer comando de la sesión: psql -X -d <database> -c \"ALTER EXTENSION timescaledb UPDATE\". Si usas la configuración de alta disponibilidad sin auth.database, espera: ese caso aún no está probado. Versiones nuevas de hoy: OpenLDAP 2.7, Gravitee 4.14, Dragonfly 2.2, Mastodon 5 y Kuma 3. Haz una copia de seguridad y lee el README de cada chart antes de actualizar."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/88
---

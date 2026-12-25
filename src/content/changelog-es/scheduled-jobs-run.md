---
title: "Corregido: las tareas programadas de Pi-hole, Snipe-IT y Kanboard"
date: 2026-12-25
summary: "Estas tres apps necesitan una tarea que se ejecuta a horas fijas. Las imágenes oficiales la inician, las nuestras solo iniciaban el servidor web y nadie se enteraba. Pi-hole vuelve a descargar sus listas de bloqueo cada semana, y la tarea falla si una lista no se puede descargar. Snipe-IT envía sus alertas de existencias, vencimientos, devoluciones y auditorías y hace su copia semanal en el volumen de datos: revisa el espacio libre. Kanboard ejecuta su tarea diaria a las 08:00 UTC, con los avisos de tareas atrasadas. Actualiza los charts para recibirlo. El issue enlazado lista las apps que aún debemos revisar."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/348
---

---
title: "Corregido: tareas programadas en Nextcloud, Koel, Lychee y Firefly III"
date: 2026-12-28
summary: "Algunas apps tienen trabajo que hacer aunque nadie las mire. El proyecto original lo arranca con cron o un planificador; nuestras imágenes solo arrancaban el servidor web, así que ese trabajo esperaba o no se hacía, y nada avisaba. Ahora Nextcloud ejecuta sus tareas en segundo plano cada cinco minutos, Koel revisa la carpeta de música y sincroniza los podcasts una vez al día, Lychee envía su correo semanal sobre fotos nuevas si lo activaste y Firefly III ejecuta su tarea diaria. Pi-hole, Snipe-IT, Kanboard y Leantime ya se corrigieron este mes. Actualiza el chart: la prueba de arranque de cada imagen comprueba ahora que el planificador funciona."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/348
---

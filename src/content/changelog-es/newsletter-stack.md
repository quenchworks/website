---
title: "newsletter-stack: boletines desde tu propio servidor"
date: 2026-12-23
summary: "El nuevo chart newsletter-stack (1.0.2026122300) instala listmonk para las listas y campañas, Stalwart como servidor de correo y PostgreSQL. Indica tu dominio y un Job de configuración crea el buzón y hace que listmonk envíe a través de él. La prueba de publicación envía una campaña, la lee en el buzón con su firma DKIM, comprueba que Stalwart no reenvía correo de desconocidos y lo repite después de un reinicio y una actualización. No prueba la entrega a otros proveedores: para eso necesitas registros DNS, salida por el puerto 25 y DNS inverso, y el README enumera los pasos."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/112
---

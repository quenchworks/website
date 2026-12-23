---
title: "waf-stack: un cortafuegos de aplicaciones web delante de tu aplicación"
date: 2026-12-23
summary: "El nuevo chart waf-stack (1.0.2026122300) pone HAProxy y Coraza, con el OWASP Core Rule Set, delante de un servicio HTTP de tu clúster. Empieza en modo detect, lee el registro y pasa a block con un solo ajuste. Nuestra prueba descubrió que un ataque detrás de 200 KB de relleno pasaba sin revisar, así que en modo block el chart rechaza las peticiones de más de 48000 bytes. Eso incluye la subida de archivos, y un ajuste permite dejarlas pasar. Solo se revisan las peticiones, y todo lo que llegue directamente a tu aplicación se salta el cortafuegos."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/115
---

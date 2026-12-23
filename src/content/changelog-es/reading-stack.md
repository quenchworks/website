---
title: "reading-stack: un lector de noticias privado"
date: 2026-12-23
summary: "El nuevo chart reading-stack (1.0.2026122300) instala Miniflux para los feeds, RSS-Bridge para los sitios que no tienen, Readeck para los artículos guardados y PostgreSQL. Miniflux rechaza por defecto las direcciones privadas, así que el chart le permite conectarse a los otros dos. Eso también permite a sus usuarios apuntar un feed a otros servicios de tu clúster; el README explica cómo conservar el valor por defecto. La prueba de publicación lee un feed de RSS-Bridge, guarda una entrada en Readeck y vuelve a comprobar ambos después de reiniciar todos los pods."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/111
---

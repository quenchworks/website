---
title: "litellm: claves, equipos y gasto en PostgreSQL"
date: 2026-12-23
summary: "El chart de litellm (1.6.2026122300) ya puede guardar en PostgreSQL las claves virtuales, los equipos, los presupuestos y el gasto. Esta opción no funcionaba: con una base de datos configurada, el proxy se detenía al arrancar, porque a la imagen le faltaban las herramientas necesarias. Ahora están en la imagen, así que el pod no descarga nada. La prueba de publicación crea una clave, sustituye el pod y vuelve a usar la clave. No hay página web de administración: el paquete de LiteLLM con el que se construye la imagen no la contiene."
tags: [images, charts]
issue: https://github.com/quenchworks/images/issues/340
---

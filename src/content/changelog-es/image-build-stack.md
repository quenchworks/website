---
title: "image-build-stack: crea imágenes en el clúster sin el socket de Docker"
date: 2026-12-23
summary: "El nuevo chart image-build-stack (1.0.2026122300) ejecuta BuildKit sin root junto a un registro Zot. Un pod del namespace crea una imagen y la sube con un solo comando, y la caché de compilación está en el registro, así que un pod nuevo de BuildKit no empieza de cero. Para subir hace falta una cuenta que creas antes, y los pods de otros namespaces no pueden usar el servicio de compilación. BuildKit necesita un perfil seccomp Unconfined, por lo que un namespace con el estándar de seguridad baseline lo rechaza."
tags: [charts, ci]
issue: https://github.com/quenchworks/charts/issues/121
---

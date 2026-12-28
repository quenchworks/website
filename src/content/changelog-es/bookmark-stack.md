---
date: 2026-12-28
title: "Nuevo stack: Karakeep con inicio de sesión único"
tags: [charts]
summary: "Enlaces, notas y páginas guardadas con búsqueda de texto completo en Karakeep, y Keycloak para iniciar sesión, conectados con una sola instalación. No hay contraseñas en Karakeep: su página lleva directamente a Keycloak y la cuenta aparece en el primer inicio de sesión. Entra antes de añadir a otras personas, porque la primera que entra es quien administra. Cada persona tiene sus propios marcadores, y las aplicaciones y la extensión del navegador usan una clave de API. Cuando alguien se va, desactiva su cuenta en Keycloak y borra a la persona en Karakeep: eso borra también sus marcadores, y sin ello una sesión abierta sigue funcionando. Y el chart de Karakeep por sí solo ya acepta plantillas de Helm en url y settings."
issue: https://github.com/quenchworks/charts/issues/163
---

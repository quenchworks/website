---
date: 2026-12-29
title: "Nuevo stack: Traccar con inicio de sesión único"
tags: [charts]
summary: "Vehículos, teléfonos y otros localizadores GPS en un mapa en vivo con Traccar, y Keycloak para iniciar sesión, conectados con una sola instalación. Tú eres el administrador de Traccar. Los teléfonos envían su posición por https a la ruta /trackers; los localizadores de los vehículos necesitan sus propios puertos, y el README explica cómo abrirlos. Una persona nueva no ve ningún dispositivo hasta que lo compartes. Cuando alguien se va, desactiva su cuenta en Keycloak y bórrala en Traccar: sin ello, su token de acceso sigue funcionando."
issue: https://github.com/quenchworks/charts/issues/169
---

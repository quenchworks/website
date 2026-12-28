---
date: 2026-12-28
title: "Nuevo stack: Mealie con inicio de sesión único"
tags: [charts]
summary: "Recetas, planes de comidas y listas de la compra en Mealie, y Keycloak para iniciar sesión, conectados con una sola instalación. Nadie se registra en Mealie: su página lleva directamente a Keycloak y la cuenta aparece en el primer inicio de sesión. Todas las personas nuevas entran en el mismo hogar y ven sus recetas. El grupo admin de Keycloak decide quién administra, y se comprueba en cada inicio de sesión. Cuando alguien se va, desactiva su cuenta en Keycloak y borra a la persona en Mealie: si no, una sesión abierta sigue funcionando. Y el chart de Mealie por sí solo ya acepta plantillas de Helm en settings."
issue: https://github.com/quenchworks/charts/issues/162
---

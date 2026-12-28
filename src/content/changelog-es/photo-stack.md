---
title: "Nuevo stack: Immich con inicio de sesión único"
date: 2026-12-28
summary: "Immich para fotos y vídeos y Keycloak para iniciar sesión, conectados con una sola instalación, tanto en la web como en la app del móvil. Un Immich nuevo deja que quien lo abra primero cree la cuenta de administrador; en este stack ese formulario está cerrado y la primera persona del chart es la administradora. El grupo admin de Keycloak decide en cada inicio de sesión: quien sale del grupo deja de ser administrador la próxima vez que entra. Si Keycloak no responde, nadie puede iniciar una sesión nueva; quien ya había entrado sigue dentro."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/156
---

---
date: 2026-12-28
title: "Nuevo stack: Homebox con inicio de sesión único"
tags: [charts]
summary: "Objetos, lugares, garantías y recibos en Homebox, y Keycloak para iniciar sesión, conectados con una sola instalación. No hay contraseñas en Homebox: su página lleva directamente a Keycloak y la cuenta aparece en el primer inicio de sesión. Homebox busca Keycloak una sola vez, al arrancar, así que el chart lo reinicia hasta que Keycloak responde. Cada persona empieza con una colección propia y puede invitar a otras. Activa «Email verified» en Keycloak para quienes añadas, porque Homebox rechaza una dirección sin verificar. Cuando alguien se va, desactiva su cuenta en Keycloak y quítala de cada colección compartida: sin ello, una sesión abierta sigue leyéndolas y cambiándolas. Y el chart de Homebox por sí solo ya acepta plantillas de Helm en settings."
issue: https://github.com/quenchworks/charts/issues/164
---

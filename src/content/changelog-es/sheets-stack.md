---
date: 2026-12-29
title: "Nuevo stack: Grist con inicio de sesión único"
tags: [charts]
summary: "Hojas de cálculo que también son una base de datos en Grist, y Keycloak para iniciar sesión, conectados con una sola instalación. Administras Grist desde el primer inicio de sesión, y sin iniciar sesión no se ve nada. Grist se detiene si Keycloak no responde al arrancar, y Kubernetes lo reinicia hasta que responde. Las fórmulas son Python y se ejecutan en un entorno aislado de gVisor. Activa «Email verified» en Keycloak para quienes añadas, porque Grist rechaza una dirección sin verificar. Cuando alguien se va, desactiva su cuenta en Keycloak y quítala de cada documento compartido: sin ello, una sesión abierta sigue leyéndolos y cambiándolos. Si usas el chart de Grist por sí solo, revisa su inicio de sesión: sin un sistema de acceso, cualquiera que pulse «Sign in» se convierte en administrador, sin contraseña. El README ya lo dice con claridad, y explica la página de configuración de una instalación nueva y dónde está su clave."
issue: https://github.com/quenchworks/charts/issues/165
---

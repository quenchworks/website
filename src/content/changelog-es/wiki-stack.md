---
title: "Nuevo stack: BookStack con inicio de sesión único"
date: 2026-12-28
summary: "Un wiki para tu equipo y Keycloak para iniciar sesión, conectados con una sola instalación. Los grupos de Keycloak deciden quién lee, quién escribe y quién administra: toda persona nueva puede leer, el grupo editor escribe y el grupo admin cambia los ajustes. El cambio se aplica en el siguiente inicio de sesión. El formulario de contraseña de BookStack está desactivado, y con él la conocida primera cuenta admin@admin.com. También funciona con un certificado de tu propia autoridad. Cuando alguien se va, desactiva su cuenta en Keycloak y borra a la persona en BookStack: si no, una sesión abierta dura hasta que pasen dos horas sin uso."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/158
---

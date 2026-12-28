---
date: 2026-12-29
title: "Nuevo stack: Actual Budget con inicio de sesión único"
tags: [charts]
summary: "Un presupuesto compartido para el hogar en Actual, y Keycloak para iniciar sesión, conectados con una sola instalación. No hay contraseñas en Actual: todos entran con Keycloak y la cuenta aparece en el primer inicio de sesión. La primera persona que entra es la administradora. Actual no recibe tráfico hasta que Keycloak responde. Puedes compartir un presupuesto con quien ya haya entrado una vez. Quien administra ve todos los presupuestos, así que activa el cifrado de extremo a extremo en el que solo deba leer su dueño. Cuando alguien se va, desactiva su cuenta en Keycloak y bórrala en Actual: sin ello, una sesión abierta sigue leyendo los presupuestos compartidos hasta una semana."
issue: https://github.com/quenchworks/charts/issues/166
---

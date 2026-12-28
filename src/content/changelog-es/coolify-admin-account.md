---
date: 2026-12-28
title: "Coolify: comprueba quién es tu administrador"
tags: [charts, security]
summary: "Nuestro chart de Coolify nunca creó la cuenta de administrador que prometía, así que la primera persona que abría la página podía registrarse como administradora. Coolify rechazaba el nombre, la contraseña y la dirección predeterminada que enviaba el chart, y solo lo escribía en su registro. Abre Coolify y comprueba que el administrador eres tú. Si nadie se ha registrado, actualiza a 1.5 y pon tu dirección real en app.rootUser.email: la cuenta se crea tras el reinicio y el registro se cierra. PostgreSQL y Redis incluidos reciben contraseñas generadas en las instalaciones nuevas. Cada versión del chart prueba ahora el inicio de sesión del administrador."
issue: https://github.com/quenchworks/charts/issues/159
---

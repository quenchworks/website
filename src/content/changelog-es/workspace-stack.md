---
title: "workspace-stack: archivos y tareas con un solo inicio de sesión"
date: 2026-12-23
summary: "El nuevo chart workspace-stack (1.0.2026122300) instala ownCloud Infinite Scale para los archivos y Vikunja para las tareas. Cada persona entra en Vikunja con su cuenta de oCIS, así que gestionas los usuarios en un solo lugar y no necesitas otro proveedor de identidad ni un servidor de base de datos. La prueba de publicación crea un usuario en oCIS, entra en Vikunja con el formulario de oCIS y comprueba que se rechazan el registro, el acceso con contraseña y los códigos inventados. Para esto, el chart ocis (1.2) incorpora configSecret, y tus propias aplicaciones también pueden usar oCIS para iniciar sesión."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/114
---

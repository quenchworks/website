---
date: 2026-12-29
title: "Nuevo stack: Semaphore con inicio de sesión único, y un arreglo para las tareas de Bash y OpenTofu"
tags: [charts, images]
summary: "Ansible, OpenTofu y scripts desde el navegador con Semaphore, y Keycloak para iniciar sesión, conectados con una sola instalación. Tú eres administrador de Semaphore, y una persona nueva no ve ningún proyecto hasta que la añades. Si ya usas nuestro Semaphore, actualízalo a la versión 1.3 del chart: las plantillas de Bash y OpenTofu fallaban porque la imagen no tenía esos programas, y Ansible fallaba en localhost porque la carpeta personal era de solo lectura. La imagen no incluye Terraform, porque su licencia no es de código abierto: elige una plantilla de OpenTofu."
issue: https://github.com/quenchworks/charts/issues/170
---

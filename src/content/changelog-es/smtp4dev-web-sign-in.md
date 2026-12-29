---
date: 2026-12-29
title: "Revisa tu smtp4dev: nuestro README nombraba el ajuste equivocado"
tags: [charts, security]
summary: "El README de smtp4dev decía que ServerOptions__AuthenticationRequired pide una contraseña. Lo hace para SMTP, IMAP y POP3, pero la página web con todos los correos capturados queda abierta. Pasa al chart 1.3.2026122900 o posterior y pon también ServerOptions__WebAuthenticationRequired en true, con un usuario. En los charts anteriores, la comprobación de salud fallaba con ese ajuste y Kubernetes reiniciaba el Pod una y otra vez. El chart 1.0.2026122900 de LubeLogger corrige el mismo fallo."
issue: https://github.com/quenchworks/charts/issues/88
---

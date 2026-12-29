---
date: 2026-12-29
title: "13 charts crean el primer administrador antes de que el servidor reciba tráfico"
tags: [charts, security]
summary: "Estos charts creaban la primera cuenta, o cambiaban una contraseña predeterminada, en una tarea posterior a la instalación. Con helm --wait, esa tarea solo se ejecuta cuando todas las partes están listas. En nuestra prueba con Zipline y una parte lenta, la página de configuración estuvo abierta a cualquiera durante 84 segundos. Ahora lo hace el propio Pod, que no recibe tráfico hasta terminar. Los charts: Audiobookshelf, Cloudreve, ConvertX, gonic, Jellyfin, Kavita, Komga, Kutt, PentAGI, SonarQube, Traccar, Trilium, Zipline. No tocan una cuenta que ya existe, tampoco si cambiaste su contraseña en la aplicación. Actualiza y, si alguno de estos servidores estaba abierto a internet durante su instalación, revisa su lista de usuarios: no debería haber nadie que no conozcas."
issue: https://github.com/quenchworks/charts/issues/168
---

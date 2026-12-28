---
date: 2026-12-29
title: "Actual Budget con OpenID: cerrado hasta que funcione el inicio de sesión"
tags: [charts, security]
summary: "Actual arranca aunque no pueda configurar OpenID, porque falta un ajuste o el proveedor no responde. En un servidor nuevo, el primer visitante podía entonces elegir la contraseña del servidor. Ahora, con la dirección del proveedor en settings, un servidor nuevo no recibe tráfico antes de que el inicio de sesión esté configurado, y se reinicia hasta que lo está. Además, el ejemplo de nuestro README estaba incompleto: faltaba ACTUAL_OPENID_SERVER_HOSTNAME, la dirección de Actual, así que OpenID nunca se configuraba para quien lo copió. Abre tu servidor en una ventana privada: si pide una contraseña que no elegiste, o te pide elegir una, busca «OpenID configured!» en el registro. Actualiza el chart de Actual a la 1.2. Si después el Pod no llega a estar listo, el registro dice por qué: configuration-error significa que falta un ajuste o que el proveedor no responde."
issue: https://github.com/quenchworks/charts/issues/166
---

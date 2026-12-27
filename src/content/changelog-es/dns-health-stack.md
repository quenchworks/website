---
title: "Nuevo: una alerta que llega aunque el DNS del clúster esté caído"
date: 2026-12-27
summary: "Cuando falla el DNS del clúster, todas las apps parecen rotas a la vez. dns-health-stack hace preguntas reales a cada Pod de DNS, te avisa cuando falla o va lento, y no necesita ese DNS para avisarte. Apagamos el DNS de un clúster de prueba entero y la alerta llegó fuera. También detecta un solo Pod de DNS roto entre varios, nombres externos que no se resuelven y una configuración que CoreDNS rechaza. El chart de Alertmanager 1.2 añade dnsPolicy: Default para dar la misma protección a tu propia instalación. No avisa a nadie hasta que añadas tu Slack o correo."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/146
---

---
title: "جديد: اعرف عندما تظهر الأخطاء لزوار مواقعك"
date: 2026-12-25
summary: "تعثر حزمة ingress-health-stack وحدها على ingress-nginx وTraefik وEnvoy Gateway في كل مساحات الأسماء، وتراقب كل موقع خلفها. وتنبّهك عندما تتجاوز أخطاء 5xx في موقع 5% من الردود، أو يصبح بطيئًا، أو لا يصله أي طلب بعد أن كان نشطًا، أو يرفض nginx إعداداته الجديدة. وتعرض لوحة واحدة كل المواقع مع طلباتها وأخطائها وزمن ردودها. فعّل العدّ أولًا: controller.metrics.enabled=true في مخطط ingress-nginx وmetrics.enabled=true في مخطط Traefik. لن يصل التنبيه إلى أحد حتى تضيف عنوان Slack أو بريدًا إلكترونيًا."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/142
---

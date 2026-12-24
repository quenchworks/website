---
title: "جديد: اعرف عندما تتوقف الرسائل في الطابور"
date: 2026-12-25
summary: "تراقب حزمة queue-health-stack خوادم Kafka وRabbitMQ وNATS JetStream التي تحددها. وتنبّهك عندما تنتظر الرسائل ولا يقرؤها أحد، أو يطول الطابور أكثر من الحد الذي تختاره، أو يوقف RabbitMQ التطبيقات التي ترسل إليه لأن القرص أو الذاكرة تكاد تنفد، أو يتوقف خادم عن الاستجابة. ويمكنك استثناء طوابير الرسائل الفاشلة (dead-letter). ثبّت الحزمة في مساحة أسماء الخوادم نفسها، واضبط metrics.enabled على true في مخطط RabbitMQ وnetworkPolicy.allowMonitoring على true في مخطط NATS. لن يصل التنبيه إلى أحد حتى تضيف عنوان Slack أو بريدًا إلكترونيًا."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/141
---

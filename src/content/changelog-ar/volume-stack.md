---
title: "جديد: اعرف قبل أن يمتلئ القرص"
date: 2026-12-24
summary: "تقيس حزمة volume-stack كل أقراص PersistentVolume المستخدمة، وتنبّهك عندما يبقى أقل من 10% من المساحة، أو عندما سيمتلئ القرص خلال 4 أيام، أو عندما توشك inodes على النفاد. ترتّب لوحة واحدة الأقراص حسب الاستخدام وتعرض المدة المتبقية لكل منها. لا ترى الحزمة أقراص hostPath وlocal-path لأن Kubernetes لا يقيسها. لن يصل التنبيه إلى أحد حتى تضيف عنوان Slack أو بريدًا إلكترونيًا، وفي ملف README مثال."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/133
---

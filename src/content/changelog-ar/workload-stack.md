---
title: "جديد: اعرف عندما يتعطل تطبيق مرة بعد مرة"
date: 2026-12-24
summary: "يعيد Kubernetes تشغيل Pod المعطّل مرة بعد مرة ولا يخبر أحدًا. تنبّهك حزمة workload-stack وتذكر السبب: الحاوية تتعطل، أو نفدت ذاكرتها، أو تعذّر جلب صورتها، أو ينقصها Secret، أو لا توجد عقدة تتسع لها. وتعرض لوحة واحدة ما هو معطّل الآن وعدد Pods الجاهزة في كل تطبيق. تستطيع الحزمة عرض قوائم Pods وDeployments وStatefulSets وDaemonSets فقط. لن يصل التنبيه إلى أحد حتى تضيف عنوان Slack أو بريدًا إلكترونيًا، وفي ملف README مثال."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/136
---

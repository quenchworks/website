---
title: "victoria-stack: المقاييس والسجلات على VictoriaMetrics"
date: 2026-12-23
summary: "يثبّت مخطط victoria-stack الجديد (1.0.2026122300) مقاييس العنقود وسجلاته في خطوة واحدة. يجمع VictoriaMetrics مقاييس العنقود، ويرسل Vector سجل كل pod إلى VictoriaLogs، وفي Grafana أربع لوحات للمقاييس. بلا operator وبلا CRD. البحث في السجلات يكون في صفحة VictoriaLogs نفسها، لأن Grafana يحتاج لها إضافة لا تحتويها صورتنا. يكتب اختبار الإصدار سطرًا من أحد الـ pods، ثم يجده باسم ذلك الـ pod وبوقت كتابته، ثم يجده مرة أخرى بعد إعادة التشغيل."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/107
---

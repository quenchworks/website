---
title: "events-stack: أحداث العنقود محفوظة 30 يومًا"
date: 2026-12-23
summary: "يحفظ مخطط events-stack الجديد (1.0.2026122300) أحداث Kubernetes التي يحذفها العنقود نفسه بعد ساعة. يقرؤها Fluent Bit ويحفظها Loki لمدة 30 يومًا، وتعرض لوحة Grafana ما تعطّل حسب مساحة الأسماء والكائن. وإذا توقف Loki تنتظر الأحداث على وحدة تخزين ثم تُرسل لاحقًا. كل من يستطيع الدخول إلى Grafana يرى أحداث كل مساحات الأسماء. ثبّته مرة واحدة لكل عنقود."
tags: [charts, observability]
issue: https://github.com/quenchworks/charts/issues/125
---

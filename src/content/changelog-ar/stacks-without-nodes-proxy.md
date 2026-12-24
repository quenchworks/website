---
title: "أمان: صلاحيات أقل لأربع حزم مراقبة"
date: 2026-12-24
summary: "لم تعد الحزم observability-stack وlgtm-stack وvictoria-stack وcost-stack تملك صلاحية nodes/proxy، التي كانت تسمح أيضًا بتشغيل أوامر داخل أي Pod في العنقود. صارت تقرأ مقاييس كل عقدة مباشرة عبر المنفذ 10250. إذا كتبت إعدادات Prometheus الخاصة بك في cost-stack أو observability-stack، فانسخ مهام العقد الجديدة من ملف values.yaml في المخطط، لأن المهام القديمة ستتلقى الخطأ 403."
tags: [charts, security]
issue: https://github.com/quenchworks/charts/issues/134
---

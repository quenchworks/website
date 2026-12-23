---
title: "إصلاح ثغرة orjson الحرجة في ثماني صور"
date: 2026-12-23
summary: "في orjson، وهي مكتبة JSON للغة Python، ثغرة حرجة (CVE-2026-120506) ولا يوجد إصدار يصلحها. تستخدم الآن Checkov و Emissary و Garak و Immich machine learning و Karapace و Langflow و Mealie و vLLM مكتبة meteorjson بدلًا منها، وهي نسخة متفرعة تحتوي على إصلاحات الباحثين الذين أبلغوا عن الثغرات. حدّث هذه الصور، أو مخططاتها إن كنت تستخدمها. في meteorjson 3.13.0 ثلاثة تنبيهات متوسطة الخطورة أُصلحت ولم تُنشر بعد، وسننتقل إلى إصدارها التالي عند صدوره. لم يعد كتالوج vLLM يتضمن 0.34.0، لذلك استخدم 0.35.0."
tags: [images, charts, security]
issue: https://github.com/quenchworks/images/issues/339
---

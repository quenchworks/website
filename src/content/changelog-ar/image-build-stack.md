---
title: "image-build-stack: ابنِ الصور داخل العنقود دون مقبس Docker"
date: 2026-12-23
summary: "يشغّل مخطط image-build-stack الجديد (1.0.2026122300) برنامج BuildKit دون صلاحيات root بجانب سجل صور Zot. يبني pod في مساحة الأسماء صورة ويرفعها بأمر واحد، وتُحفظ ذاكرة البناء المؤقتة في السجل، فلا يبدأ pod جديد من BuildKit من الصفر. يحتاج الرفع إلى حساب تنشئه مسبقًا، ولا تستطيع الـ pods في مساحات الأسماء الأخرى استخدام خدمة البناء. يحتاج BuildKit إلى ملف seccomp من نوع Unconfined، لذلك ترفضه مساحة أسماء تطبّق معيار baseline لأمان الـ pods."
tags: [charts, ci]
issue: https://github.com/quenchworks/charts/issues/121
---

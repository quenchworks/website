---
title: "لم يعد kubectl drain ينتظر إلى الأبد"
date: 2026-12-25
summary: "كان نحو 180 مخططًا يُبقي الـ Pod الوحيد على عقدته، فلا ينتهي إفراغ العقدة ولا ترقية العنقود. يستطيع الآن Pod واحد مغادرة عقدته في كل مرة. مع نسخة واحدة يتوقف التطبيق أثناء انتقالها، فشغّل نسختين أو أكثر لتجنّب ذلك. وإن كنت قد حددت minAvailable أو maxUnavailable بنفسك فلن يتغير شيء لديك. رقِّ باستخدام --reset-then-reuse-values وليس --reuse-values الذي يُبقي القيمة القديمة."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/138
---

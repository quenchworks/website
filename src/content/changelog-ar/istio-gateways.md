---
title: "بوابات الدخول والخروج لـ Istio"
date: 2026-12-22
summary: "يمنح مخطط istiod و mesh-stack الآن كل Gateway من الصنف istio وكيل Envoy خاصًا به، على صورة istio-proxyv2 نفسها التي تستخدمها نقاط العبور. اربط مسارات HTTPRoute من أي مساحة أسماء؛ وتنتقل الحركة من البوابة إلى الحاويات داخل الشبكة عبر TLS متبادل بهوية البوابة نفسها. الميزة مفعّلة افتراضيًا في mesh-stack ومعطّلة في istiod (gateway.enabled). يجب تثبيت تعريفات Gateway API أولًا. يرسل اختبار الإصدار طلبات HTTP و HTTPS من خارج الشبكة، ويتوقع 404 لمضيف بلا مسار، ويتحقق من تلك الهوية في سجل ztunnel. حقن الحاويات الجانبية غير مشمول بعد."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/100
---

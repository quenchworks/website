---
title: "نقاط عبور L7 لشبكة Istio ambient"
date: 2026-12-22
summary: "يستطيع مخطط istiod و mesh-stack الآن تشغيل نقاط العبور (waypoints)، وهي جزء L7 من وضع ambient في Istio، على صورة istio-proxyv2 من الفهرس. أنشئ Gateway من الصنف istio-waypoint، وضع الوسم على مساحة الأسماء، فتسري مسارات HTTPRoute المرتبطة بخدمة على الحركة داخل الشبكة. الميزة مفعّلة افتراضيًا في mesh-stack ومعطّلة في istiod، لأنها تتيح لـ istiod إنشاء Deployments و Services في أي مساحة أسماء. يجب تثبيت تعريفات Gateway API أولًا. يشترط اختبار الإصدار أن توجّه نقطة العبور طلب GET وترفض طلب POST. بوابات الدخول وحقن الحاويات الجانبية غير مشمولة بعد."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/99
---

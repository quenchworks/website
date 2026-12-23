---
title: "إصلاح: مرشّحات لوحات Grafana لكائنات Kubernetes في اثنين من الـ stacks"
date: 2026-12-23
summary: "في observability-stack وlgtm-stack كانت المقاييس الخاصة بالـ pods والـ deployments وغيرها من كائنات Kubernetes تحمل namespace وpod وnode الخاصة بالمُجمِّع الذي ينشرها. لذلك لم تعمل مرشّحات الـ namespace والـ node في اللوحات المرفقة مع هذه المقاييس، ولم يُرجع البحث عن pod باسمه أي نتيجة. أُصلح ذلك في observability-stack 1.15.2026122301 وlgtm-stack 1.10.2026122300. إذا كانت استعلاماتك تستخدم exported_namespace أو exported_pod أو exported_node فغيّرها إلى namespace وpod وnode عند الترقية. المقاييس المحفوظة قبل الترقية تبقى بالأسماء القديمة."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/108
---

---
title: "Fixed: dashboard filters for Kubernetes objects in two stacks"
date: 2026-12-23
summary: "In observability-stack and lgtm-stack, metrics about pods, deployments and other Kubernetes objects carried the namespace, pod and node of the collector that reports them. The namespace and node filters of the bundled dashboards did not work for these metrics, and looking up a pod by name found nothing. Fixed in observability-stack 1.15.2026122301 and lgtm-stack 1.10.2026122300. If your own queries use exported_namespace, exported_pod or exported_node, change them to namespace, pod and node when you upgrade. Metrics stored before the upgrade keep the old names."
tags: [charts]
issue: https://github.com/quenchworks/charts/issues/108
---

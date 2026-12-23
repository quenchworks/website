---
title: "image-build-stack: build images in the cluster without a Docker socket"
date: 2026-12-23
summary: "The new image-build-stack chart (1.0.2026122300) runs rootless BuildKit next to a Zot registry. A pod in the namespace builds an image and pushes it with one command, and the build cache lives in the registry, so a new BuildKit pod does not start from zero. A push needs an account that you create first, and pods in other namespaces cannot use the build daemon. BuildKit needs an Unconfined seccomp profile, so a namespace with the baseline Pod Security Standard refuses it."
tags: [charts, ci]
issue: https://github.com/quenchworks/charts/issues/121
---

---
date: 2026-12-30
title: "A Brotli flaw inside Keycloak, Trino and Zipkin is fixed"
tags: [images, security]
summary: "The Java library brotli4j carried a native decoder that could write outside its buffer. Six images are rebuilt."
issue: https://github.com/quenchworks/images/issues/335
---

- **The flaw is critical.** A crafted Brotli stream could make the decoder write outside its memory ([GHSA-x524-jrqf-vwq6](https://github.com/advisories/GHSA-x524-jrqf-vwq6)). The fix is in brotli4j 1.24.0.
- **Three images carried the decoder itself:** [Keycloak](https://quench-works.com/images/keycloak/) 26.7.5, [Trino](https://quench-works.com/images/trino/) and [Zipkin](https://quench-works.com/images/zipkin/).
- **Three more listed only the Java part,** without the native decoder: [SkyWalking](https://quench-works.com/images/skywalking/), [Nessie](https://quench-works.com/images/nessie/) and [Floci](https://quench-works.com/images/floci/). They moved too.
- **What to do:** update the chart, or pull the image again. The version numbers are the same and the digests are new.

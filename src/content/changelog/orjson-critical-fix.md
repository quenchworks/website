---
title: "Critical orjson vulnerability fixed in eight images"
date: 2026-12-23
summary: "orjson, a JSON library for Python, has a critical vulnerability (CVE-2026-120506) and no fixed release. Checkov, Emissary, Garak, Immich machine learning, Karapace, Langflow, Mealie and vLLM now use meteorjson instead, a fork with the fixes from the researchers who reported the bugs. Update these images, or their charts if you use them. meteorjson 3.13.0 has three medium advisories of its own, fixed but not released yet; we will move to its next release when it is out. The vLLM catalog no longer lists 0.34.0, so please use 0.35.0."
tags: [images, charts, security]
issue: https://github.com/quenchworks/images/issues/339
---

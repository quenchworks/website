---
date: 2026-12-29
title: "Calico 3.33, now built from source all the way down"
tags: [images, charts]
summary: "The Calico chart moves from 3.32.0 to 3.33.1. The node agent no longer starts from a distribution package: we now build its eBPF programs, BIRD and nftables from source too. Read the upgrade notes if you set calicoImages yourself."
issue: https://github.com/quenchworks/images/issues/250
---

- **Fewer images.** Calico 3.33 runs Typha, kube-controllers, the CNI installer and more from one image. The chart now pins three Calico images: `calico/calico`, `calico/node` and `calico/third-party-cni-plugins`.
- **`helm upgrade` works again.** With chart 1.1 it stopped at a setup job with a conflict on `ipPools`. We found this while testing the move from 1.1 to 1.2. Upgrade straight to 1.2; in our test, running Pods kept their network the whole time.
- **If you set `calicoImages` yourself,** remove the old entries first. The operator rejects a list with names it does not know.
- **IPIP pools:** Felix now programs the cluster routes, not BIRD.
- **Retired images:** `calico-cni`, `calico-csi`, `calico-key-cert-provisioner`, `calico-kube-controllers`, `calico-node-driver-registrar`, `calico-pod2daemon-flexvol` and `calico-typha` stay at 3.32.0 and get no more updates. Their digests still pull.
- The [chart's page](https://quench-works.com/charts/calico/) has the upgrade notes, and [Calico's release notes](https://docs.tigera.io/calico/latest/release-notes/) have the full list.

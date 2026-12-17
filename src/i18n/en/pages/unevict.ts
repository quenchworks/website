// Copy for the unevict project page.
const copy = {
  metaTitle: 'unevict · QuenchWorks',
  metaDescription: 'unevict finds Kubernetes pods the kubelet evicts for ephemeral storage, or is about to, names the check that tripped, reports them per workload, and raises the limit where you opt in. Open source, by QuenchWorks.',
  h1: 'Find the pods your disk limits are evicting',
  lead: 'A pod with <code class="font-mono text-paper">limits.ephemeral-storage</code> or an emptyDir <code class="font-mono text-paper">sizeLimit</code> is evicted, with no grace period, the moment its write layer, logs or volumes pass the limit. unevict reads the numbers the kubelet already measures, names the check that tripped, suggests a limit that fits, and raises it where you opt in.',
  cta: 'View on GitHub',
  chart: 'Helm chart',
  changelog: 'What changed in each release',
  sub: 'MIT · Go · one Deployment, no node agent · amd64 and arm64',
  termTitle: 'kubectl, in the kind e2e',
  termNote: 'Output of the kind end-to-end test: pods the kubelet evicted, and one within its limits.',
  hWhy: 'Why you need it',
  why: [
    {
      title: 'Evicted says nothing about why',
      body: 'The pod ends Failed with reason Evicted and its controller starts a new one. Whether the emptyDir, the pod total or one container tripped, and what filled it, is in a message most dashboards never show.',
    },
    {
      title: 'The kubelet checks in a fixed order',
      body: 'The pod check counts emptyDir volumes and the container check does not, so a pod with one container and a cache volume usually trips the pod check first. unevict reports the check the kubelet actually used.',
    },
    {
      title: 'Node pressure is a different problem',
      body: 'A pod evicted because the node ran out of disk was within its limits. unevict counts those apart and never raises a limit for them.',
    },
  ],
  hSteps: 'How it works',
  steps: [
    {
      title: 'List',
      body: 'Every 30 seconds the operator lists pods and records each one the kubelet evicted for local storage, with the check its message names.',
    },
    {
      title: 'Measure',
      body: 'It reads every node\'s <span class="font-mono">/stats/summary</span> through the API server\'s node proxy: per container the write layer and logs, per pod each emptyDir volume. No DaemonSet, no host mounts, no privileges.',
    },
    {
      title: 'Report',
      body: 'Pods roll up to their Deployment, StatefulSet, DaemonSet or Job. One <span class="font-mono">StorageReport</span> per workload names the check, splits the peak into write layer, logs and volumes, and gives a suggested limit. An Event records each new eviction.',
    },
    {
      title: 'Raise, when asked',
      body: 'Annotate a workload, or its Namespace, and unevict raises <span class="font-mono">limits.ephemeral-storage</span> or the emptyDir <span class="font-mono">sizeLimit</span> by 1.5 or to the peak plus 25%, capped at 20Gi. <span class="font-mono">restore=true</span> puts the first values back. unevict never lowers a value and never removes a limit.',
    },
  ],
  hInstall: 'Install',
  installHelm: 'helm: install, read the reports, opt in',
  installOther: 'other ways: Go, Docker, release binaries',
  siblings: 'unevict is the disk sibling of',
  siblingsAnd: 'for CPU and',
  siblingsEnd: 'for memory.',
  hReq: 'Requirements',
  req: [
    { name: 'Kubernetes', body: 'The kubelet stats summary through the API server\'s node proxy; the chart grants <span class="font-mono">nodes/proxy</span> get, pods and events read, and patch on workloads only when <span class="font-mono">operator.remediate</span> is on.' },
    { name: 'CPU', body: 'amd64 and arm64.' },
    { name: 'Limits', body: 'unevict raises limits, never adds or removes them: a pod without an ephemeral-storage limit or a sizeLimit is evicted only by node pressure. Bare Pods and Jobs are reported only, since ephemeral storage cannot change on a running pod.' },
  ],
};

export type Copy = typeof copy;
export default copy;

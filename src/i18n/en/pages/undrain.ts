// Copy for the undrain project page.
const copy = {
  metaTitle: 'undrain · QuenchWorks',
  metaDescription: 'undrain finds what would block a Kubernetes node drain, says why for every pod, reports it per PodDisruptionBudget, and stops broken pods from holding a node where you opt in. Open source, by QuenchWorks.',
  h1: 'Know what blocks a node drain before you drain',
  lead: 'A node upgrade can wait for hours on one pod, while <code class="font-mono text-paper">kubectl drain</code> repeats the same sentence. It says the same for a budget that waits for a pod and for one that can never be met. undrain tells them apart, on every node, before the upgrade starts.',
  cta: 'View on GitHub',
  chart: 'Helm chart',
  changelog: 'What changed in each release',
  sub: 'MIT · Go · one Deployment, no node agent · amd64 and arm64',
  termTitle: 'undrain check, from the kind e2e',
  termNote: 'From the end-to-end test in kind, shortened. The test asks the API server about every pod too, and both must agree.',
  hWhy: 'Why you need it',
  why: [
    { title: 'One sentence, two problems', body: 'A budget held up by a broken pod clears when the pod recovers. A budget of one pod that must stay never clears. Kubernetes answers both with the same words.' },
    { title: 'Drains wait without end', body: 'kubectl drain tries again every five seconds and has no time limit by default. Managed upgrades wait, then fail or force their way.' },
    { title: 'Broken pods hold healthy nodes', body: 'By default a budget also protects pods that are not ready. When too few are ready, a drain cannot even take the broken ones.' },
  ],
  hSteps: 'How it works',
  steps: [
    { title: 'Check', body: '<span class="font-mono">undrain check</span> lists every pod that a drain could not evict now, with the cause. Nothing to install, and it evicts nothing. Exit code 3 stops your upgrade script.' },
    { title: 'Judge', body: 'It follows the eviction API: two budgets, a budget that never allows, or too few ready pods. DaemonSet and static pods are left out, as a drain leaves them.' },
    { title: 'Report', body: 'The operator keeps one <span class="font-mono">DrainReport</span> per budget, with the cause, the nodes it holds and what would help. A rollout that takes a moment is not reported.' },
    { title: 'Fix, when asked', body: 'Annotate a budget, or its Namespace, and a drain may take pods that are not ready. <span class="font-mono">restore=true</span> puts the policy back. <span class="font-mono">minAvailable</span> and <span class="font-mono">maxUnavailable</span> are never changed.' },
  ],
  hInstall: 'Install',
  installHelm: 'helm: install, read the reports, opt in',
  installOther: 'other ways: Go, Docker, release binaries',
  siblings: 'undrain is the node sibling of',
  siblingsAnd: 'for CPU,',
  siblingsMemory: 'for memory,',
  siblingsDisk: 'for disk and',
  siblingsEnd: 'for probes.',
  hReq: 'Requirements',
  req: [
    { name: 'Kubernetes', body: 'Tested on 1.37. The chart grants read on pods, namespaces and budgets, and patch on budgets only when <span class="font-mono">operator.remediate</span> is on. It has no right to evict.' },
    { name: 'CPU', body: 'amd64 and arm64.' },
    { name: 'Limits', body: 'It does not say whether the pods fit on another node, and it ignores annotations that only an autoscaler reads. The answer is about now.' },
  ],
};

export type Copy = typeof copy;
export default copy;

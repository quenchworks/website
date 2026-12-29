// Copy for the unprobe project page.
const copy = {
  metaTitle: 'unprobe · QuenchWorks',
  metaDescription: 'unprobe finds Kubernetes containers that their own liveness probe keeps restarting, says why the probe failed, reports it per workload, and gives the probe more time where you opt in. Open source, by QuenchWorks.',
  h1: 'Find the healthy containers your probes restart',
  lead: 'A liveness probe that is too strict restarts a container that works. All <code class="font-mono text-paper">kubectl get pod</code> shows is a crash loop with exit code 137. unprobe reads the kubelet\'s events, tells a probe that ran out of time from a probe that is right, and gives the first kind more time where you opt in.',
  cta: 'View on GitHub',
  chart: 'Helm chart',
  changelog: 'What changed in each release',
  sub: 'MIT · Go · one Deployment, no node agent · amd64 and arm64',
  termTitle: 'unprobe top, in the kind e2e',
  termNote: 'Output of the kind end-to-end test: two probes that ran out of time, and one that is right.',
  hWhy: 'Why you need it',
  why: [
    { title: 'It looks like something else', body: 'Exit code 137 with reason Error reads like a memory kill or a bug. Only the kubelet\'s events name the probe, and the API server drops them after an hour.' },
    { title: 'Most fixes are guesses', body: 'People raise every number of the probe or delete it. unprobe names the one value that ran out: how long a start may take, or how long one check may take.' },
    { title: 'Some probes are right', body: 'A probe that restarts a broken container does its job. When the check gets an error answer, or the container stopped answering, unprobe says so and leaves the probe alone.' },
  ],
  hSteps: 'How it works',
  steps: [
    { title: 'List', body: 'Every 30 seconds the operator lists pods and the kubelet\'s <span class="font-mono">Killing</span> and <span class="font-mono">Unhealthy</span> events. No DaemonSet, no host mounts, no access to the kubelet.' },
    { title: 'Judge', body: 'A check that ran out of time is a slow answer. A refused check that killed at the first chance after a start is a slow start. Everything else counts as failing.' },
    { title: 'Report', body: 'Pods roll up to their Deployment, StatefulSet, DaemonSet or Job. One <span class="font-mono">ProbeReport</span> per workload has the kills, the cause, the kubelet\'s message and what would help. It stays after the events are gone.' },
    { title: 'Widen, when asked', body: 'Annotate a workload, or its Namespace, and unprobe adds a <span class="font-mono">startupProbe</span> or raises <span class="font-mono">timeoutSeconds</span>, up to a cap. <span class="font-mono">restore=true</span> puts the first values back. It never makes a probe stricter and never changes a readiness probe.' },
  ],
  hInstall: 'Install',
  installHelm: 'helm: install, read the reports, opt in',
  installOther: 'other ways: Go, Docker, release binaries',
  siblings: 'unprobe is the probe sibling of',
  siblingsAnd: 'for CPU,',
  siblingsMemory: 'for memory and',
  siblingsEnd: 'for disk.',
  hReq: 'Requirements',
  req: [
    { name: 'Kubernetes', body: 'Tested on 1.37. The chart grants read on pods and events, and patch on workloads only when <span class="font-mono">operator.remediate</span> is on.' },
    { name: 'CPU', body: 'amd64 and arm64.' },
    { name: 'Limits', body: 'The kubelet sends few events about a container that restarts all the time, so the number of kills is a lower bound. Bare Pods and Jobs are reported only, since a probe cannot change on a running pod.' },
  ],
};

export type Copy = typeof copy;
export default copy;

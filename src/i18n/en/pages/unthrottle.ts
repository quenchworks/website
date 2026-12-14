// Copy for the unthrottle project page.
const copy = {
  "metaTitle": "unthrottle · QuenchWorks",
  "metaDescription": "unthrottle finds Kubernetes containers slowed down by their CPU limits, reports them per workload, alerts, and removes the limit where you opt in. Open source, by QuenchWorks.",
  "h1": "Find the pods your CPU limits are slowing down",
  "lead": "A container with <code class=\"font-mono text-paper\">limits.cpu</code> is paused every time it spends its share of a 100 ms period, even on an idle node. Average CPU looks fine while requests stall. unthrottle reads the kernel's throttling counters on every node, names the workloads that are hurting, and lifts the limit where you opt in.",
  "cta": "View on GitHub",
  "chart": "Helm chart",
  "sub": "MIT · Go · Linux nodes on cgroup v2 · amd64 and arm64",
  "termTitle": "kubectl, in the release gate",
  "termNote": "Output of the chart release gate on kind: a Deployment that burns 4 cores under a 200m limit.",
  "hSteps": "How it works",
  "steps": [
    {
      "title": "Measure",
      "body": "An agent DaemonSet reads <span class=\"font-mono\">nr_throttled</span> and <span class=\"font-mono\">nr_periods</span> from cgroup v2 for every container, read-only and unprivileged, plus <span class=\"font-mono\">cpu.pressure</span> where the kernel has PSI, which also catches CPU waits the limit did not cause."
    },
    {
      "title": "Judge",
      "body": "The operator keeps a 10 minute window per Deployment, StatefulSet, DaemonSet or Job and flags a container throttled in 5% or more of the periods it wanted to run. Two or more operator replicas elect a leader through a Lease."
    },
    {
      "title": "Report",
      "body": "One <span class=\"font-mono\">ThrottleReport</span> per workload, with the stall each throttled period adds to a request, plus <span class=\"font-mono\">CPUThrottled</span> Events, alerts and metrics."
    },
    {
      "title": "Fix, when asked",
      "body": "Annotate a workload and unthrottle removes <span class=\"font-mono\">limits.cpu</span> from its throttled containers, keeping or setting <span class=\"font-mono\">requests.cpu</span>. The report shows the exact patch before you opt in, <span class=\"font-mono\">restore=true</span> puts the limit back, and workloads a VPA manages or the CPU Manager pins keep theirs."
    }
  ],
  "hArch": "Architecture",
  "archAlt": "An agent on every node reads cgroup v2 cpu.stat; the operator writes ThrottleReports and Events, alerts Alertmanager, pushes OTLP and is scraped by Prometheus.",
  "scroll": "Scroll sideways to see the whole diagram.",
  "hInstall": "Install",
  "installHelm": "helm: install, read the reports, opt in",
  "installOther": "other ways: Go, Docker, release binaries",
  "hTele": "Wired into your monitoring",
  "tele": [
    {
      "name": "Prometheus",
      "body": "Metrics from every agent and the operator, with scrape annotations, a ServiceMonitor and a PrometheusRule."
    },
    {
      "name": "Alertmanager",
      "body": "A CPULimitThrottling alert per throttled container, resolved when it stops."
    },
    {
      "name": "OpenTelemetry",
      "body": "The same metrics pushed over OTLP/HTTP to a collector."
    },
    {
      "name": "Grafana",
      "body": "A dashboard ConfigMap for the Grafana sidecar: the most throttled containers, stall per throttled period, usage against the limit."
    },
    {
      "name": "Kubernetes Events",
      "body": "CPUThrottled, CPULimitRemoved and CPULimitRestored on the workload itself."
    }
  ],
  "stacks": "It also ships as an optional part of the",
  "stacksAnd": "and",
  "stacksEnd": " stacks.",
  "hFast": "Fast and light",
  "fastLead": "Agents watch their own node's pods instead of polling the API server, and the operator collects every node in parallel. The node scan was rewritten to read only kubepods trees with raw syscalls.",
  "fastCols": [
    "One node scan",
    "First build",
    "Now"
  ],
  "fastRows": [
    [
      "Time",
      "13.9 ms",
      "2.47 ms"
    ],
    [
      "Memory",
      "3.59 MB",
      "0.35 MB"
    ],
    [
      "Allocations",
      "13,766",
      "3,785"
    ]
  ],
  "fastNote": "Go benchmark: a node with 110 pods of 4 containers and 200 system services. 82% faster, 90% less memory.",
  "hReq": "Requirements",
  "req": [
    {
      "name": "Kubernetes",
      "body": "1.25 or newer, containerd or CRI-O, either cgroup driver."
    },
    {
      "name": "Nodes",
      "body": "Linux on cgroup v2: Ubuntu 21.10+, Debian 11+, Fedora 31+, RHEL, Rocky and Alma 9+, Amazon Linux 2023, Bottlerocket, Flatcar, Talos, GKE COS, AKS Azure Linux."
    },
    {
      "name": "CPU",
      "body": "amd64 and arm64."
    },
    {
      "name": "Not yet",
      "body": "cgroup v1 nodes (Amazon Linux 2, RHEL 8 without <span class=\"font-mono\">systemd.unified_cgroup_hierarchy=1</span>) are on the roadmap. Windows nodes have no CFS quota to measure."
    }
  ]
};

export type Copy = typeof copy;
export default copy;

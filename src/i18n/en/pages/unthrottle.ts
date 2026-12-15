// Copy for the unthrottle project page.
const copy = {
  "metaTitle": "unthrottle · QuenchWorks",
  "metaDescription": "unthrottle finds Kubernetes containers slowed down by their CPU limits, reports them per workload, alerts, and removes the limit where you opt in. Open source, by QuenchWorks.",
  "h1": "Find the pods your CPU limits are slowing down",
  "lead": "A container with <code class=\"font-mono text-paper\">limits.cpu</code> is paused every time it spends its share of a 100 ms period, even on an idle node. Average CPU looks fine while requests stall. unthrottle reads the kernel's throttling counters on every node, names the workloads that are hurting, and lifts the limit where you opt in.",
  "cta": "View on GitHub",
  "chart": "Helm chart",
  "changelog": "What changed in each release",
  "sub": "MIT · Go · Linux nodes on cgroup v2 or v1 · amd64 and arm64",
  "termTitle": "kubectl, in the release gate",
  "termNote": "Output of the chart release gate on kind: a Deployment that burns 4 cores under a 200m limit.",
  "hWhy": "Why you need it",
  "why": [
    {
      "title": "Average CPU hides it",
      "body": "CFS gives each container its limit as a quota per 100 ms period. A container that bursts spends it early and is paused for the rest of the period, so a pod averaging 20% of its limit can still be throttled in half its periods."
    },
    {
      "title": "It shows up as latency",
      "body": "A throttled period adds stall time to whatever request was running. It reaches you as p99 latency and timeouts while the CPU graphs look healthy, so nobody suspects the limit."
    },
    {
      "title": "Finding it by hand is slow",
      "body": "The counters live per container in every node's cgroups. Without a tool you write PromQL over cAdvisor series, roll it up per workload, decide what is bad enough, and edit the YAML yourself."
    }
  ],
  "hCompare": "How it compares",
  "compareLead": "VPA and Goldilocks size requests from usage, a different question from whether a limit is pausing you. They work alongside unthrottle, which never removes a limit that a VPA in Auto or Recreate mode manages.",
  "compareBoth": "Both ship in this catalog, hardened and pinned by digest:",
  "compareCols": [
    "",
    "unthrottle",
    "VPA",
    "Goldilocks",
    "Alert on cAdvisor"
  ],
  "compareRows": [
    [
      "Reads the kernel's throttling counters",
      "Yes",
      "No, sizes requests from usage",
      "No, shows VPA recommendations",
      "Yes, per container"
    ],
    [
      "One verdict per workload, at its own threshold",
      "Yes",
      "No",
      "No",
      "You write the rollup"
    ],
    [
      "Shows how long each throttled period stalls",
      "Yes",
      "No",
      "No",
      "No"
    ],
    [
      "Removes or raises limits.cpu when you opt in, and restores it",
      "Yes",
      "Changes requests, keeps the limit-to-request ratio",
      "No, recommends only",
      "No"
    ],
    [
      "Warns about or denies an apply that keeps a throttling limit",
      "Yes",
      "No",
      "No",
      "No"
    ],
    [
      "Results without Prometheus",
      "Yes, ThrottleReports and Events",
      "Yes, needs metrics-server",
      "Needs VPA",
      "No"
    ]
  ],
  "hSteps": "How it works",
  "steps": [
    {
      "title": "Measure",
      "body": "An agent DaemonSet reads <span class=\"font-mono\">nr_throttled</span> and <span class=\"font-mono\">nr_periods</span> from cgroup v2 (or the v1 <span class=\"font-mono\">cpu,cpuacct</span> controller) for every container, read-only and unprivileged, plus <span class=\"font-mono\">cpu.pressure</span> where the kernel has PSI, which also catches CPU waits the limit did not cause."
    },
    {
      "title": "Judge",
      "body": "The operator keeps a 10 minute window per Deployment, StatefulSet, DaemonSet or Job and flags a container throttled in 5% or more of the periods it wanted to run. A <span class=\"font-mono\">throttle-threshold</span> annotation on a workload or its Namespace sets a tighter or looser bar, and a restart picks the window up from the last report instead of waiting 10 minutes. Two or more operator replicas elect a leader through a Lease."
    },
    {
      "title": "Report",
      "body": "One <span class=\"font-mono\">ThrottleReport</span> per workload, with the stall each throttled period adds to a request and the threshold it was judged at, plus <span class=\"font-mono\">CPUThrottled</span> Events, alerts and metrics. An optional admission policy warns, or denies, when an apply keeps a limit that throttled."
    },
    {
      "title": "Fix, when asked",
      "body": "Annotate a workload, or its whole Namespace, and unthrottle removes <span class=\"font-mono\">limits.cpu</span> from its throttled containers, keeping or setting <span class=\"font-mono\">requests.cpu</span>, or raises the limit step by step up to a ceiling you set. Running bare pods and Job pods are resized in place. The report shows the exact patch before you opt in, <span class=\"font-mono\">restore=true</span> puts the limit back, and excluded containers, workloads a VPA manages and pods the CPU Manager pins keep theirs."
    }
  ],
  "hArch": "Architecture",
  "archAlt": "An agent on every node reads cpu.stat from cgroup v2 (or v1); the operator judges each workload against its threshold, writes ThrottleReports and Events, removes or raises opted-in limits, alerts Alertmanager, pushes OTLP, and is scraped by Prometheus for the Grafana dashboard.",
  "scroll": "Scroll sideways to see the whole diagram.",
  "hInstall": "Install",
  "installHelm": "helm: install, read the reports, opt in",
  "installOther": "other ways: Go, Docker, release binaries",
  "hKeep": "Keep the limit off",
  "keepLead": "A removed limit comes back with the next deploy that still sets it. <span class=\"font-mono\">unthrottle policy</span> turns the workloads it fixed into an admission policy that denies, warns about or audits a <span class=\"font-mono\">limits.cpu</span> on them, in the engine your cluster already runs. Every format carries the same check; run it again after unthrottle fixes more workloads.",
  "keepAlt": "unthrottle policy lists the fixed workloads and prints one CEL check as a ValidatingAdmissionPolicy, a Kyverno ValidatingPolicy or a Gatekeeper ConstraintTemplate; the next deploy that sets limits.cpu on a fixed container is denied, warned or audited.",
  "keepVap": "Kubernetes 1.30+: nothing to install",
  "keepKyverno": "Kyverno 1.20+: a ValidatingPolicy",
  "keepGatekeeper": "Gatekeeper 3.16+: template, then constraint",
  "hTele": "Wired into your monitoring",
  "tele": [
    {
      "name": "Prometheus",
      "body": "Metrics from every agent and the operator, with scrape annotations, a ServiceMonitor and a PrometheusRule whose alert fires on the operator's own verdict, at each workload's threshold. It also alerts when the operator stops reporting or an agent is missing from a node it should run on."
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
      "body": "A dashboard ConfigMap for the Grafana sidecar: the containers the operator judges throttled, each beside its own threshold, then the most throttled containers, stall per throttled period, usage against the limit."
    },
    {
      "name": "Kubernetes Events",
      "body": "CPUThrottled, CPULimitRemoved, CPULimitRaised and CPULimitRestored on the workload itself."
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
      "body": "1.25 or newer, containerd or CRI-O, either cgroup driver. In-place resize of running pods needs 1.33 or newer."
    },
    {
      "name": "Nodes",
      "body": "Linux on cgroup v2: Ubuntu 21.10+, Debian 11+, Fedora 31+, RHEL, Rocky and Alma 9+, Amazon Linux 2023, Bottlerocket, Flatcar, Talos, GKE COS, AKS Azure Linux. On cgroup v1 (Amazon Linux 2, RHEL 8) everything but the PSI stall totals."
    },
    {
      "name": "CPU",
      "body": "amd64 and arm64."
    },
    {
      "name": "Limits",
      "body": "Windows nodes are not supported: they have no CFS quota to measure. CPU burst (<span class=\"font-mono\">cpu.max.burst</span>) is not read, because Kubernetes has no field for a pod to ask for it; once it does, unthrottle will judge with it."
    }
  ]
};

export type Copy = typeof copy;
export default copy;

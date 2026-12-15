// Copy for the unoom project page.
const copy = {
  "metaTitle": "unoom · QuenchWorks",
  "metaDescription": "unoom finds Kubernetes containers OOM killed by, or living at, their memory limits, reports them per workload, alerts, and raises the limit where you opt in. Open source, by QuenchWorks.",
  "h1": "Find the pods your memory limits are killing",
  "lead": "When a container reaches <code class=\"font-mono text-paper\">limits.memory</code>, the OOM killer ends it, the pod restarts, and the next spike does it again. unoom reads the kernel's memory counters on every node, names the workloads that are being killed or are about to be, suggests a limit that fits, and raises it where you opt in.",
  "cta": "View on GitHub",
  "chart": "Helm chart",
  "changelog": "What changed in each release",
  "sub": "MIT · Go · Linux nodes on cgroup v2 or v1 · amd64 and arm64",
  "termTitle": "kubectl, in the kind e2e",
  "termNote": "Output of the kind end-to-end test: a Deployment that needs 70 MiB under a 64Mi limit.",
  "hWhy": "Why you need it",
  "why": [
    {
      "title": "A restart count is not an answer",
      "body": "OOMKilled shows up as one more restart on one pod. Which workloads are being killed, how often, and by how much they are short takes PromQL over kube-state-metrics and cAdvisor series that most teams never write."
    },
    {
      "title": "The near misses come first",
      "body": "A container that peaks at 95% of its limit has not been killed yet. It will be on the next busy day. unoom reports the peak working set against the limit, so you raise it before the page fires."
    },
    {
      "title": "Picking the new limit is guesswork",
      "body": "A killed container never shows how much it needed. unoom raises in capped steps until the kills stop, keeps the first limit for a restore, and a policy keeps the next deploy from lowering it again."
    }
  ],
  "hCompare": "How it compares",
  "compareLead": "VPA and Goldilocks size requests from usage over days. unoom answers a narrower question, fast: is this limit killing the container, and what limit stops it. It never touches a workload that a VPA in Auto or Recreate mode manages.",
  "compareBoth": "Both ship in this catalog, hardened and pinned by digest:",
  "compareCols": ["", "unoom", "VPA", "Goldilocks", "Alert on kube-state-metrics"],
  "compareRows": [
    ["Counts OOM kills, including child processes the container survived", "Yes", "No", "No", "Restarts only"],
    ["Peak working set against the limit, per workload", "Yes", "No", "No", "You write the rollup"],
    ["Suggests the limit that fits", "Yes", "Requests, from usage", "Shows VPA recommendations", "No"],
    ["Raises limits.memory when you opt in, capped, and restores it", "Yes", "Changes requests, keeps the ratio", "No, recommends only", "No"],
    ["Warns about or denies an apply that lowers a limit back", "Yes", "No", "No", "No"],
    ["Results without Prometheus", "Yes, MemoryReports and Events", "Yes, needs metrics-server", "Needs VPA", "No"]
  ],
  "hSteps": "How it works",
  "steps": [
    {
      "title": "Measure",
      "body": "An agent DaemonSet reads each container's working set, limit, <span class=\"font-mono\">memory.peak</span>, <span class=\"font-mono\">oom_kill</span> and limit-hit counts and <span class=\"font-mono\">memory.pressure</span> from cgroup v2 (or the v1 memory controller), read-only and unprivileged, and joins them with the pod's restarts and its last termination reason."
    },
    {
      "title": "Judge",
      "body": "The operator keeps a one hour window per Deployment, StatefulSet, DaemonSet or Job and flags a container that was OOM killed in it, or peaked at 90% of its limit. A <span class=\"font-mono\">threshold</span> annotation on a workload or its Namespace moves the bar. Two or more operator replicas elect a leader, and a new one starts from the reports."
    },
    {
      "title": "Report",
      "body": "One <span class=\"font-mono\">MemoryReport</span> per workload with the kills, the peak, the share of the limit it used and a suggested limit, plus <span class=\"font-mono\">OOMKilled</span> Events, alerts and metrics. An optional admission policy warns when an apply sets a limit below a measured peak."
    },
    {
      "title": "Raise, when asked",
      "body": "Annotate a workload, or its whole Namespace, and unoom raises <span class=\"font-mono\">limits.memory</span> by 1.5 or to the peak plus 25%, up to a ceiling you set. A request equal to the limit moves with it, so Guaranteed pods stay Guaranteed. Bare pods and Job pods are resized in place. The report shows the exact patch before you opt in, and <span class=\"font-mono\">restore=true</span> puts the first limit back. unoom never removes a memory limit."
    }
  ],
  "hArch": "Architecture",
  "archAlt": "An agent on every node reads memory.current, memory.stat, memory.max, memory.peak, memory.events and memory.pressure from cgroup v2 (or v1); the operator judges each workload over a one hour window, writes MemoryReports and Events, raises opted-in limits, alerts Alertmanager, pushes OTLP, and is scraped by Prometheus for the Grafana dashboard.",
  "scroll": "Scroll sideways to see the whole diagram.",
  "hInstall": "Install",
  "installHelm": "helm: install, read the reports, opt in",
  "installOther": "other ways: Go, Docker, release binaries",
  "hKeep": "Keep the limit up",
  "keepLead": "A raised limit goes back down with the next deploy that still sets the old value. <span class=\"font-mono\">unoom policy</span> turns the workloads it raised into an admission policy that denies, warns about or audits a lower <span class=\"font-mono\">limits.memory</span> on them, in the engine your cluster already runs. A higher limit always passes.",
  "keepAlt": "unoom policy lists the raised workloads and prints one CEL check as a ValidatingAdmissionPolicy, a Kyverno ValidatingPolicy or a Gatekeeper ConstraintTemplate; the next deploy that sets the limit below the raised value is denied, warned or audited.",
  "keepVap": "Kubernetes 1.30+: nothing to install",
  "keepKyverno": "Kyverno 1.20+: a ValidatingPolicy",
  "keepGatekeeper": "Gatekeeper 3.16+: template, then constraint",
  "hTele": "Wired into your monitoring",
  "tele": [
    {"name": "Prometheus", "body": "Metrics from every agent and the operator, with scrape annotations, a ServiceMonitor and a PrometheusRule whose alerts fire on the operator's own verdict. It also alerts when the operator stops reporting or an agent is missing from a node."},
    {"name": "Alertmanager", "body": "MemoryLimitOOMKilled and MemoryLimitNear per container short of memory, resolved when it recovers."},
    {"name": "OpenTelemetry", "body": "The same metrics pushed over OTLP/HTTP to a collector."},
    {"name": "Grafana", "body": "A dashboard ConfigMap for the Grafana sidecar: the containers short of memory beside their threshold, the most OOM killed, peak against the limit and memory PSI."},
    {"name": "Kubernetes Events", "body": "OOMKilled, MemoryAtLimit, MemoryLimitRaised and MemoryLimitRestored on the workload itself."}
  ],
  "unthrottle": "unoom is the memory half of",
  "unthrottleEnd": ", which does the same for CPU limits. They share a node: the agents listen on 9810 and 9820.",
  "hReq": "Requirements",
  "req": [
    {"name": "Kubernetes", "body": "1.25 or newer, containerd or CRI-O, either cgroup driver. In-place resize of bare pods and Jobs needs 1.33 or newer; the admission policies need 1.30."},
    {"name": "Nodes", "body": "Linux on cgroup v2 or v1. <span class=\"font-mono\">memory.peak</span> needs kernel 5.19+; without it the peak is the highest working set the agent sampled. On v1 there are no PSI totals."},
    {"name": "CPU", "body": "amd64 and arm64."},
    {"name": "Limits", "body": "unoom raises limits, never removes them: a container without a memory limit is reported, but there is nothing to raise. An init container OOM killed during start-up is raised in the workload's template too; a running pod's init containers have finished, so they are not resized."}
  ]
};

export type Copy = typeof copy;
export default copy;

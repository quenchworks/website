// Copy for the projects page.
const copy = {
  metaTitle: 'Projects · QuenchWorks',
  metaDescription: 'Open-source tools QuenchWorks builds and ships next to the catalog, each with a signed image and a Helm chart.',
  h1: 'Projects',
  lead: 'Tools we write ourselves, for problems we hit running the catalog. Each one ships the way the catalog does: a signed image, a Helm chart, and its source on GitHub.',
  open: 'Read about {name}',
  source: 'Source',
  chart: 'Helm chart',
  image: 'Container image',
  items: [
    {
      slug: 'unthrottle',
      name: 'unthrottle',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Finds the Kubernetes pods that CPU limits are slowing down, reports them per workload, raises alerts, and removes the limit where you opt in.',
    },
    {
      slug: 'unoom',
      name: 'unoom',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Finds the Kubernetes pods that memory limits are OOM killing, or are about to, reports them per workload, raises alerts, and raises the limit where you opt in.',
    },
    {
      slug: 'unevict',
      name: 'unevict',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Finds the Kubernetes pods the kubelet evicts for ephemeral storage, or is about to, names the check that tripped, reports them per workload, and raises the limit where you opt in.',
    },
    {
      slug: 'unprobe',
      name: 'unprobe',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Finds the Kubernetes containers that their own liveness probe keeps restarting, says why the probe failed, reports it per workload, and gives the probe more time where you opt in.',
    },
    {
      slug: 'undrain',
      name: 'undrain',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Finds what would block a Kubernetes node drain, says why for every pod, reports it per PodDisruptionBudget, and stops broken pods from holding a node where you opt in.',
    },
    {
      slug: 'qwdiff',
      name: 'qwdiff',
      meta: 'MIT · Go · Linux + macOS + Windows',
      summary: 'Compares two container images and shows what an upgrade changes: findings fixed and introduced, packages, executables, runtime config and size, with an exit code for CI.',
      imageOnly: true,
    },
  ],
};

export type Copy = typeof copy;
export default copy;

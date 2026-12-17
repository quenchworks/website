// Copy for the projects page.
const copy = {
  metaTitle: 'Projects · QuenchWorks',
  metaDescription: 'Open-source tools QuenchWorks builds and ships next to the catalog, each with a signed image and a Helm chart.',
  h1: 'Projects',
  lead: 'Tools we write ourselves, for problems we hit running the catalog. Each one ships the way the catalog does: a signed image, a Helm chart, and its source on GitHub.',
  open: 'Read more',
  source: 'Source',
  chart: 'Helm chart',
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
  ],
};

export type Copy = typeof copy;
export default copy;

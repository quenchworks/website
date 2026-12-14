// Copy for components/ApiReference.astro.
const copy = {
  metaTitle: "API reference · QuenchWorks",
  metaDescription: "Interactive OpenAPI reference for the free QuenchWorks JSON API, expand any endpoint and Try it out against live, same-origin data.",
  T: {
    eyebrow: 'API · REFERENCE',
    title: 'API reference',
    intro: 'An interactive reference for the read-only JSON API, driven by the OpenAPI spec. Expand any endpoint and use "Try it out" to send a live request and read the real response, no key, no auth, same-origin.',
    docsLink: 'Prose API docs',
    specLink: 'Raw OpenAPI spec',
    noscript: 'The interactive tester needs JavaScript. The raw OpenAPI spec is available directly:',
  },
};

export type Copy = typeof copy;
export default copy;

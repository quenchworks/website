// Docs name a version LINE (images/node:24, images/static:VERSION, charts/redis ... --version VERSION) and the
// build prints the newest published version of it, so a guide cannot go stale. A line that left the catalog stops
// the build. Used by the Vite plugin below (astro.config.mjs), check-doc-refs.mjs and check-dockerfiles.mjs.
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const load = (f) => JSON.parse(readFileSync(new URL(f, import.meta.url), 'utf8'));
const tags = new Map(load('./images.json').map((i) => [i.slug, (i.versions ?? []).map((v) => v.version)]));
const chartVersion = new Map(load('./charts.json').map((c) => [c.slug, c.chartVersion]));
const newest = (vs) => vs.toSorted((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0];

export function resolveRefs(text) {
  let chart;
  const need = (what, v) => { if (!v) throw new Error(`docs: ${what} is not in the catalog`); return v; };
  return text
    .replace(/((images\/|quenchworks\/|(?<![\w./-]))([a-z0-9-]+)):(VERSION|\d+(?:\.\d+)*)(-amd64|-arm64)?(?![\w.])/g, (all, ref, path, slug, line, arch = '') => {
      if (path !== 'images/' && !tags.has(slug)) return all; // a port, a digest, another registry's app
      const vs = (tags.get(slug) ?? []).filter((v) => /^\d/.test(v) && (line === 'VERSION' || v === line || v.startsWith(`${line}.`)));
      return `${ref}:${need(`images/${slug}:${line}`, newest(vs))}${arch}`;
    })
    // VERSION elsewhere is the version of the chart named last before it (or first in the block)
    .replace(/charts\/([a-z0-9-]+)|\bVERSION\b/g, (m, slug) => {
      if (slug) { chart = slug; return m; }
      return need(`chart ${chart}`, chartVersion.get(chart));
    });
}

/** Code blocks and inline code of a markdown source; prose is left alone. */
export const resolveMarkdown = (md) => md.replace(/```[\s\S]*?```|`[^`\n]+`/g, (code) => (/images\/|charts\/|\w:(VERSION|\d)/.test(code) ? resolveRefs(code) : code));

/** Vite plugin: the docs reach the MDX compiler already resolved, whichever markdown processor Astro uses. */
export const catalogRefs = () => ({
  name: 'catalog-refs',
  enforce: 'pre',
  load(id) {
    const file = id.split('?')[0];
    if (/\/src\/content\/docs[^/]*\/.*\.mdx$/.test(file)) return resolveMarkdown(readFileSync(file, 'utf8'));
  },
});

if (process.argv[1] === new URL(import.meta.url).pathname) {
  assert.match(resolveRefs('images/node:24'), /^images\/node:24\.\d+\.\d+$/);
  assert.match(resolveRefs('images/static:VERSION'), /:\d{8}$/);
  assert.equal(resolveRefs('charts/redis --version VERSION'), `charts/redis --version ${chartVersion.get('redis')}`);
  assert.match(resolveRefs('registry.internal/quenchworks/redis:VERSION'), /redis:\d/);
  assert.equal(resolveRefs('localhost:8080 app:1.2'), 'localhost:8080 app:1.2');
  assert.throws(() => resolveRefs('images/node:1'));
  assert.match(resolveMarkdown('redis:VERSION `images/node:24`'), /^redis:VERSION `images\/node:24\.\d/);
  console.log('ok');
}

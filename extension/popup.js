// Searches the catalog index the service worker keeps, by slug and name.
const SITE = 'https://quench-works.com';
const q = document.getElementById('q');
const status = document.getElementById('status');
const results = document.getElementById('results');

function link(href, text) {
  const a = document.createElement('a');
  a.href = href;
  a.textContent = text;
  a.target = '_blank';
  a.rel = 'noopener';
  return a;
}

function render(index, term) {
  results.replaceChildren();
  const t = term.trim().toLowerCase();
  if (!t) {
    status.textContent = `${index.length} images in the catalog`;
    return;
  }
  const hits = index.filter((e) => e.slug.includes(t) || e.name.toLowerCase().includes(t)).slice(0, 25);
  status.textContent = hits.length ? `${hits.length === 25 ? '25+' : hits.length} matches` : 'No match. Suggest it on quench-works.com/suggest';
  for (const e of hits) {
    const li = document.createElement('li');
    const name = document.createElement('span');
    name.className = 'name';
    name.textContent = e.name;
    const meta = document.createElement('span');
    meta.className = 'meta';
    meta.textContent = `${e.version} · ${e.grade ? `grade ${e.grade}` : 'not yet scanned'}`;
    li.append(name, meta, document.createElement('br'), link(`${SITE}/images/${encodeURIComponent(e.slug)}`, 'Image'));
    if (e.chart) li.append(link(`${SITE}/charts/${encodeURIComponent(e.slug)}`, 'Helm chart'));
    results.append(li);
  }
}

(async () => {
  try {
    const { index, error } = await chrome.runtime.sendMessage({ type: 'index' });
    if (error || !index) throw new Error(error || 'no index');
    render(index, '');
    q.addEventListener('input', () => render(index, q.value));
  } catch (err) {
    status.textContent = `Could not load the catalog: ${err.message}`;
  }
})();

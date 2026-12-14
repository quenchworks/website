// On a Docker Hub image page or an Artifact Hub Helm chart page, asks the service worker whether
// QuenchWorks ships that app and, if it does, shows a small notice with links. Both sites are
// single-page apps, so the URL is re-checked once a second instead of only on load.
const SITE = 'https://quench-works.com';

function appName(url) {
  const parts = url.pathname.split('/').filter(Boolean);
  if (url.hostname === 'hub.docker.com') {
    if (parts[0] === '_' && parts[1]) return { name: parts[1], kind: 'image' };
    if (parts[0] === 'r' && parts[2]) return { name: parts[2], kind: 'image' };
  }
  if (url.hostname === 'artifacthub.io' && parts[0] === 'packages' && parts[1] === 'helm' && parts[3]) {
    return { name: parts[3], kind: 'chart' };
  }
  return null;
}

let shownFor = '';
let host = null;

function remove() {
  host?.remove();
  host = null;
}

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

function show(match, kind) {
  remove();
  const slug = encodeURIComponent(match.slug);
  host = document.createElement('div');
  const root = host.attachShadow({ mode: 'closed' });
  const grade = match.grade ? `grade ${esc(match.grade)}` : 'not yet scanned';
  const chartLink = match.chart
    ? `<a href="${SITE}/charts/${slug}" target="_blank" rel="noopener">Helm chart</a>`
    : '';
  root.innerHTML = `
    <style>
      :host { all: initial; }
      .box { position: fixed; inset-inline-end: 16px; inset-block-start: 96px; z-index: 2147483000;
        max-width: 320px; padding: 12px 14px; font: 14px/1.4 system-ui, sans-serif;
        background: #eae6db; color: #2b2233; border: 1px solid #2b2233; box-shadow: 3px 3px 0 #2b2233; }
      @media (prefers-color-scheme: dark) {
        .box { background: #2b2233; color: #eae6db; border-color: #d9a36a; box-shadow: 3px 3px 0 #d9a36a; }
        a { color: #c9a07a; }
      }
      p { margin: 0 0 8px; }
      .meta { font: 12px/1.4 ui-monospace, monospace; }
      a { color: #2f5d6b; margin-inline-end: 12px; }
      button { position: absolute; inset-block-start: 4px; inset-inline-end: 6px; border: 0;
        background: none; color: inherit; font-size: 16px; cursor: pointer; }
      button:focus-visible, a:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
    </style>
    <div class="box" role="status">
      <button type="button" aria-label="Dismiss">&times;</button>
      <p><strong>QuenchWorks</strong> ships a hardened ${kind === 'chart' && match.chart ? 'chart' : 'image'} for ${esc(match.name)}.</p>
      <p class="meta">${esc(match.version)} · ${grade}</p>
      <a href="${SITE}/images/${slug}" target="_blank" rel="noopener">Image</a>${chartLink}
    </div>`;
  root.querySelector('button').addEventListener('click', remove);
  document.body.append(host);
}

async function check() {
  if (location.href === shownFor) {
    // Docker Hub re-renders the document after load and drops nodes it did not create
    if (host && !host.isConnected) document.body.append(host);
    return;
  }
  shownFor = location.href;
  const app = appName(new URL(location.href));
  if (!app) return remove();
  try {
    const { match } = await chrome.runtime.sendMessage({ type: 'lookup', name: app.name });
    if (match && location.href === shownFor) show(match, app.kind);
    else remove();
  } catch {
    // the extension was reloaded or updated under this page; the next navigation retries
  }
}

check();
setInterval(check, 1000);

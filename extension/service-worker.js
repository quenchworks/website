// Keeps a copy of the QuenchWorks catalog index in chrome.storage and answers lookups from the
// content script and the popup. The worker can stop at any time, so nothing lives in variables.
const INDEX_URL = 'https://quench-works.com/api/v1/index.json';
const DAY_MINUTES = 24 * 60;

// Docker official image names that differ from the QuenchWorks slug.
const ALIASES = {
  postgres: 'postgresql',
  mongo: 'mongodb',
  registry: 'distribution',
  openjdk: 'jre',
  'eclipse-temurin': 'jre',
};

async function refresh() {
  const res = await fetch(INDEX_URL, { cache: 'no-cache' });
  if (!res.ok) throw new Error(`index.json answered ${res.status}`);
  const { data } = await res.json();
  await chrome.storage.local.set({ index: data, fetchedAt: Date.now() });
  return data;
}

async function getIndex() {
  const { index } = await chrome.storage.local.get('index');
  return index ?? refresh();
}

async function lookup(name) {
  const key = String(name || '').toLowerCase();
  const slug = ALIASES[key] ?? key;
  const index = await getIndex();
  return index.find((e) => e.slug === slug) ?? null;
}

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.alarms.create('refresh', { periodInMinutes: DAY_MINUTES });
  try {
    await refresh();
  } catch (err) {
    console.warn('QuenchWorks: first index fetch failed, will retry on demand', err);
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name !== 'refresh') return;
  try {
    await refresh();
  } catch (err) {
    console.warn('QuenchWorks: index refresh failed', err);
  }
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  (async () => {
    try {
      if (message?.type === 'lookup') sendResponse({ match: await lookup(message.name) });
      else if (message?.type === 'index') sendResponse({ index: await getIndex() });
      else sendResponse({ error: 'unknown message' });
    } catch (err) {
      sendResponse({ error: String(err) });
    }
  })();
  return true;
});

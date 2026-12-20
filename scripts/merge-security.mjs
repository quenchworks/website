// The nightly scan stores one file per image under src/data/security/<slug>.json, because a
// single security.json passed GitHub's 100 MB file limit (106 MB on 2026-12-19). This merges
// them back into src/data/security.json (gitignored), which the pages and /api/v1 import.
// `npm run build` and `npm run sync` run it first.
//
//   node scripts/merge-security.mjs  ->  src/data/security.json
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const ROOT = fileURLToPath(new URL('..', import.meta.url));
export const SHARD_DIR = ROOT + 'src/data/security/';
export const MERGED = ROOT + 'src/data/security.json';

/** Every shard as one { slug: record } object, keys sorted. */
export function readShards() {
  let files = [];
  try { files = readdirSync(SHARD_DIR).filter((f) => f.endsWith('.json')); } catch { /* first run */ }
  // sort by slug, not file name: "a-b.json" sorts before "a.json", "a" before "a-b"
  const slugs = files.map((f) => f.slice(0, -5)).sort();
  return Object.fromEntries(slugs.map((s) => [s, JSON.parse(readFileSync(SHARD_DIR + s + '.json', 'utf8'))]));
}

/** Replace the shard directory with one file per slug in `all`. */
export function writeShards(all) {
  rmSync(SHARD_DIR, { recursive: true, force: true });
  mkdirSync(SHARD_DIR, { recursive: true });
  for (const [slug, rec] of Object.entries(all)) {
    writeFileSync(SHARD_DIR + slug + '.json', JSON.stringify(rec, null, 2) + '\n');
  }
}

export function writeMerged(all) {
  writeFileSync(MERGED, JSON.stringify(all) + '\n');
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const all = readShards();
  if (!Object.keys(all).length) throw new Error(`no shards in ${SHARD_DIR}`);
  writeMerged(all);
  console.log(`merge-security: ${Object.keys(all).length} images -> src/data/security.json`);
}

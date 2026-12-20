// check-dist-files.mjs, fail the build when dist nears Cloudflare Pages' 20,000-file
// cap or holds a file over its 25 MiB per-file limit. Either fails the deploy and the live
// site stays on the old build.
// Runs last in `pnpm build`, after Pagefind has written its fragments.
import { readdirSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const LIMIT = 19000;
const dist = resolve(fileURLToPath(new URL('.', import.meta.url)), '..', 'dist');
const files = readdirSync(dist, { recursive: true, withFileTypes: true }).filter((e) => e.isFile());
const count = files.length;

// 24 MiB, one under Cloudflare's 25 MiB per-file cap
const MAX_BYTES = 24 * 1024 * 1024;
const big = files
  .map((e) => join(e.parentPath, e.name))
  .map((p) => [p, statSync(p).size])
  .filter(([, size]) => size > MAX_BYTES);
if (big.length) {
  for (const [p, size] of big) console.error(`check-dist-files: ${p} is ${(size / 1048576).toFixed(1)} MiB (Cloudflare caps a file at 25 MiB).`);
  process.exit(1);
}

if (count > LIMIT) {
  console.error(
    `check-dist-files: dist has ${count} files, over the ${LIMIT} guard (Cloudflare Pages fails silently past 20,000). ` +
      'Find what grew (per-version pages x 3 locales, Pagefind fragments) and cut it before deploying.',
  );
  process.exit(1);
}
console.log(`check-dist-files: ${count} files (guard ${LIMIT}, Cloudflare cap 20,000).`);

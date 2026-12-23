#!/usr/bin/env node
// Builds and runs every Dockerfile in the build guides and in src/data/dockerfile-templates against the tiny apps in
// scripts/samples, on the published images.
// Until 2026-12-23 the Node guide called `cp` and `npm run` in an image with neither a shell nor coreutils.
// Needs Docker. Usage: node scripts/check-dockerfiles.mjs [guide...]   e.g. node go
import { execFile } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { promisify } from 'node:util';
import { resolveRefs } from '../src/data/catalog-refs.mjs';

const run = promisify(execFile);
const only = process.argv.slice(2);
const opts = { maxBuffer: 1 << 26, timeout: 600_000 };
const jobs = ['node', 'python', 'go', 'java', 'dotnet'].flatMap((g) =>
  [...readFileSync(`src/content/docs/build-${g}.mdx`, 'utf8').matchAll(/```dockerfile\n([\s\S]*?)```/g)].map((m, i) => ({ name: `${g}-${i + 1}`, app: g, text: resolveRefs(m[1]) })));
for (const f of readdirSync('src/data/dockerfile-templates')) {
  const app = f.replace('.dockerfile', '');
  const ver = readdirSync(`src/data/dockerfiles/${app}`).sort((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0];
  jobs.push({ name: app, app: { composer: 'php', yarn: 'yarn4' }[app] ?? app, text: readFileSync(`src/data/dockerfiles/${app}/${ver}`, 'utf8') });
}
// PHP's command is a web server, which never exits: run the page once instead
const ARGS = { php: ['public/index.php'] };

let bad = 0;
for (const { name, app, text } of jobs.filter((j) => !only.length || only.some((o) => o === j.name || o === j.app))) {
  const tag = `qw-docs-${name}`;
  try {
    const build = run('docker', ['build', '-q', '-t', tag, '-f', '-', `scripts/samples/${app}`], opts);
    build.child.stdin.end(text);
    await build;
    const { stdout, stderr } = await run('docker', ['run', '--rm', '--read-only', '--tmpfs', '/tmp', '-m', '512m', tag, ...(ARGS[app] ?? [])], opts);
    if (!(stdout + stderr).includes('sample ok')) throw new Error(`ran, but printed: ${stdout}${stderr}`);
    console.log(`ok ${name}`);
  } catch (e) {
    bad++;
    console.error(`FAIL ${name}\n${String(e.stderr || e.message).slice(-1500)}`);
  } finally {
    await run('docker', ['image', 'rm', '-f', tag]).catch(() => {});
  }
}
process.exit(bad ? 1 : 0);

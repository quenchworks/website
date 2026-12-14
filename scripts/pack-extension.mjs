// Zips extension/ into public/downloads/quenchworks-extension.zip, the file the /extension page
// links to. Run after changing anything in extension/ and commit the zip with the change.
import { execFileSync } from 'node:child_process';
import { mkdirSync, rmSync } from 'node:fs';

const out = 'public/downloads/quenchworks-extension.zip';
mkdirSync('public/downloads', { recursive: true });
rmSync(out, { force: true });
// -X: no extra file attributes (owner ids) in the zip
execFileSync('zip', ['-q', '-r', '-X', `../${out}`, '.'], { cwd: 'extension', stdio: 'inherit' });
console.log(`wrote ${out}`);

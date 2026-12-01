#!/usr/bin/env node
// WCAG 2.1 contrast for the Hejaz Survey Plate tokens in src/styles/global.css.
// Reads the day (:root) and night (prefers-color-scheme: dark) values from the
// file itself, so a token edit is measured, never retyped. Exit 1 on any miss.
// Usage: node scripts/check-contrast.mjs
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('../src/styles/global.css', import.meta.url), 'utf8');

function tokens(block) {
  const out = {};
  for (const m of block.matchAll(/--qw-([a-z-]+):\s*(#[0-9a-f]{6})/gi)) out[m[1]] = m[2];
  return out;
}
const dayStart = css.indexOf(':root {\n  color-scheme: light dark;');
const nightStart = css.indexOf('@media (prefers-color-scheme: dark) {\n  :root {');
if (dayStart < 0 || nightStart < 0) throw new Error('token blocks not found in global.css');
const day = tokens(css.slice(dayStart, nightStart));
const night = { ...day, ...tokens(css.slice(nightStart, css.indexOf('}\n}', nightStart))) };

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const ratio = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
// mix fg at alpha over bg (text-ash/70 and friends)
const over = (fg, alpha, bg) =>
  '#' + [1, 3, 5].map((i) => Math.round(parseInt(fg.slice(i, i + 2), 16) * alpha + parseInt(bg.slice(i, i + 2), 16) * (1 - alpha)))
    .map((v) => v.toString(16).padStart(2, '0')).join('');

// [foreground, background, minimum, what]
const pairs = (t) => [
  [t.paper, t.ink, 4.5, 'headings on the ground'],
  [t.paper, t.graphite, 4.5, 'headings on a surface'],
  [t.ash, t.ink, 4.5, 'running copy on the ground'],
  [t.ash, t.graphite, 4.5, 'running copy on a surface'],
  [over(t.ash, 0.7, t.graphite), t.graphite, 4.5, 'text-ash/70 on a surface'],
  [t['on-route'], t.route, 4.5, 'stamp label on route ink'],
  [t.route, t.ink, 3, 'route ink as a graphic on the ground'],
  [t.link, t.ink, 4.5, 'links on the ground'],
  [t.link, t.graphite, 4.5, 'links on a surface'],
  [t['sev-ok-text'], t.graphite, 4.5, 'grade text, clean'],
  [t['sev-unknown-text'], t.graphite, 4.5, 'grade text, unknown'],
  [t['sev-warn-text'], t.graphite, 4.5, 'grade text, low/medium'],
  [t['sev-bad-text'], t.graphite, 4.5, 'grade text, high/critical'],
];

let failed = 0;
for (const [mode, t] of [['day', day], ['night', night]]) {
  for (const [fg, bg, min, what] of pairs(t)) {
    const r = ratio(fg, bg);
    const ok = r >= min;
    if (!ok) failed++;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${mode.padEnd(5)} ${r.toFixed(2).padStart(5)}:1 (min ${min}) ${what} ${fg} on ${bg}`);
  }
}
process.exit(failed ? 1 : 0);

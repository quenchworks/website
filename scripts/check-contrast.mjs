#!/usr/bin/env node
// WCAG 2.1 contrast for the Hejaz Survey Plate tokens in src/styles/global.css.
// Reads the day (:root) and night (prefers-color-scheme: dark) values from the
// file itself, so a token edit is measured, never retyped. Exit 1 on any miss.
// Usage: node scripts/check-contrast.mjs
import { plateTokens, ratio, over } from '../src/lib/plate.mjs';

const { day, night } = plateTokens();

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

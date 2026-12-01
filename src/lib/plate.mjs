// The Hejaz Survey Plate tokens, read from src/styles/global.css so a ratio on the
// identity page or in scripts/check-contrast.mjs is measured, never retyped.
import { readFileSync } from 'node:fs';

const tokens = (block) => Object.fromEntries([...block.matchAll(/--qw-([a-z-]+):\s*(#[0-9a-f]{6})/gi)].map((m) => [m[1], m[2]]));

/** { day, night } maps of token name -> #hex, from the two blocks in global.css. */
export function plateTokens(cssPath = new URL('../styles/global.css', import.meta.url)) {
  const css = readFileSync(cssPath, 'utf8');
  const dayStart = css.indexOf(':root {\n  color-scheme: light dark;');
  const nightStart = css.indexOf('@media (prefers-color-scheme: dark) {\n  :root {');
  if (dayStart < 0 || nightStart < 0) throw new Error('plate token blocks not found in global.css');
  const day = tokens(css.slice(dayStart, nightStart));
  const night = { ...day, ...tokens(css.slice(nightStart, css.indexOf('}\n}', nightStart))) };
  return { day, night };
}

const lum = (hex) => {
  const c = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};

/** WCAG 2.1 contrast ratio of two #rrggbb colours. */
export function ratio(a, b) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

/** fg at alpha laid over bg, as #rrggbb (for text-ash/70 and friends). */
export function over(fg, alpha, bg) {
  return '#' + [1, 3, 5]
    .map((i) => Math.round(parseInt(fg.slice(i, i + 2), 16) * alpha + parseInt(bg.slice(i, i + 2), 16) * (1 - alpha)))
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('');
}

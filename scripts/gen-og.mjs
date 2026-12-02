// gen-og.mjs, generate the Open Graph images for the QuenchWorks website.
//
// Reads the app list from src/data/charts.json + src/data/images.json and writes one 1200x630 PNG per
// unique slug to public/og/<slug>.png, plus the site card public/og.svg + public/og.png, in the Hejaz
// Survey Plate (DESIGN.md): Salt White stock with the plate grid, Black Iris type, Archivo for the
// headline, Public Sans for prose, JetBrains Mono for machine text, and the route (3px Keffiyeh Red with
// square mileposts) as the only accent.
//
// Rasterized with rsvg-convert. It cannot read woff2, so the site's own @fontsource-variable files are
// decompressed to TTF in a temp dir and handed over through a private fontconfig. fontconfig names a
// variable font after its default instance, hence the family names below.
// Idempotent and re-runnable:  node scripts/gen-og.mjs

import { execFileSync } from 'node:child_process';
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const outDir = join(root, 'public', 'og');
const RSVG = '/usr/bin/rsvg-convert';

// Day plate tokens (src/styles/global.css :root).
const STOCK = '#eae6db'; // Salt White, the plate stock
const HAIR = '#cbc3b1'; // line (hairline)
const IRIS = '#2b2233'; // Black Iris, headings and keylines
const BASALT = '#333333'; // ash, running copy
const ROUTE = '#8b1e2d'; // Keffiyeh Red, the route
const DISPLAY = "'Archivo SemiBold'";
const PROSE = "'Public Sans Thin'";
const MONO = "'JetBrains Mono'";

/** Escape XML special characters for safe inclusion in SVG text. */
function xml(s) {
  return String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

// Read both data sets. Charts take precedence over images for shared metadata,
// but either source alone is enough to render a card.
const charts = JSON.parse(readFileSync(join(root, 'src/data/charts.json'), 'utf8'));
const images = JSON.parse(readFileSync(join(root, 'src/data/images.json'), 'utf8'));

/** Build a unified, de-duplicated map of slug -> card metadata. */
const apps = new Map();
for (const e of images) {
  if (!apps.has(e.slug)) {
    apps.set(e.slug, { slug: e.slug, name: e.name, category: e.category, kind: 'image' });
  }
}
for (const e of charts) {
  // Charts win: a slug with a chart is the richer, install-able artifact.
  apps.set(e.slug, { slug: e.slug, name: e.name, category: e.category, kind: 'chart' });
}

/** Headline size so the name fits ~1040px; Archivo 900 averages ~0.6em per glyph. */
function headlineSize(name) {
  for (const size of [120, 104, 92, 80, 70, 62, 54, 48]) {
    if (name.length * size * 0.6 <= 1040) return size;
  }
  return 44;
}

/** The shared plate: stock, grid in the surveyed upper area, hairline frame, mark and wordmark. */
function plate(body) {
  return `<svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="fine" width="16" height="16" patternUnits="userSpaceOnUse">
      <path d="M16 0H0V16" fill="none" stroke="${HAIR}" stroke-width="1" stroke-opacity="0.55"/>
    </pattern>
    <pattern id="heavy" width="96" height="96" patternUnits="userSpaceOnUse">
      <path d="M96 0H0V96" fill="none" stroke="${HAIR}" stroke-width="1.5"/>
    </pattern>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#fff" stop-opacity="1"/>
      <stop offset="0.62" stop-color="#fff" stop-opacity="0"/>
    </linearGradient>
    <mask id="survey"><rect width="1200" height="630" fill="url(#fade)"/></mask>
  </defs>
  <rect width="1200" height="630" fill="${STOCK}"/>
  <g mask="url(#survey)">
    <rect x="25" y="25" width="1150" height="580" fill="url(#fine)"/>
    <rect x="25" y="25" width="1150" height="580" fill="url(#heavy)"/>
  </g>
  <rect x="24.5" y="24.5" width="1151" height="581" fill="none" stroke="${IRIS}" stroke-width="1"/>
  <!-- the brand mark, public/brand/icon-auto.svg in its day colours -->
  <g transform="translate(64,52) scale(0.6)">
    <path d="M50 12 L86 33 L50 54 L14 33 Z" fill="${IRIS}"/>
    <path d="M14 33 L50 54 L50 92 L14 72 Z" fill="${IRIS}" opacity="0.52"/>
    <path d="M86 33 L50 54 L50 92 L86 72 Z" fill="${IRIS}" opacity="0.80"/>
    <path d="M14 46 L50 67 L86 46" fill="none" stroke="${STOCK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
    <path d="M14 59 L50 80 L86 59" fill="none" stroke="${STOCK}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
  </g>
  <text x="134" y="98" font-family="${MONO}" font-size="24" font-weight="600" letter-spacing="6" fill="${IRIS}">QUENCHWORKS</text>
${body}
  <!-- the route: built from source, CVE-gated, signed, pinned by digest -->
  <rect x="72" y="533" width="1056" height="3" fill="${ROUTE}"/>
  <rect x="68" y="528" width="13" height="13" fill="${ROUTE}"/>
  <rect x="417" y="528" width="13" height="13" fill="${ROUTE}"/>
  <rect x="769" y="528" width="13" height="13" fill="${ROUTE}"/>
  <rect x="1119" y="528" width="13" height="13" fill="${ROUTE}"/>
  <g font-family="${MONO}" font-size="17" font-weight="500" letter-spacing="2" fill="${BASALT}">
    <text x="68" y="572">FROM SOURCE</text>
    <text x="417" y="572">CVE-GATED</text>
    <text x="769" y="572">SIGNED</text>
    <text x="1132" y="572" text-anchor="end">PINNED</text>
  </g>
</svg>
`;
}

/** Per-app card: category, the name as the headline, the GHCR path. */
function buildSvg(app) {
  const name = app.name || app.slug;
  const size = headlineSize(name);
  const ghcr = `ghcr.io/quenchworks/${app.kind === 'chart' ? 'charts' : 'images'}/${app.slug}`;
  const kind = app.kind === 'chart' ? 'HELM CHART' : 'CONTAINER IMAGE';
  const label = app.category ? `${kind}  /  ${app.category.toUpperCase()}` : kind;
  return plate(`  <text x="72" y="212" font-family="${MONO}" font-size="22" font-weight="500" letter-spacing="3" fill="${BASALT}">${xml(label)}</text>
  <text x="68" y="${232 + size}" font-family="${DISPLAY}" font-size="${size}" font-weight="900" letter-spacing="${(-0.03 * size).toFixed(1)}" fill="${IRIS}">${xml(name)}</text>
  <text x="72" y="452" font-family="${MONO}" font-size="26" font-weight="500" fill="${IRIS}">${xml(ghcr)}</text>`);
}

/** The site card (public/og.svg, public/og.png). */
function siteSvg() {
  return plate(`  <text x="68" y="260" font-family="${DISPLAY}" font-size="88" font-weight="900" letter-spacing="-2.6" fill="${IRIS}">The hardened catalog</text>
  <text x="68" y="356" font-family="${DISPLAY}" font-size="88" font-weight="900" letter-spacing="-2.6" fill="${IRIS}">Bitnami left behind.</text>
  <text x="72" y="430" font-family="${PROSE}" font-size="30" font-weight="400" fill="${BASALT}">CVE-gated container images and signed Helm charts, built from source.</text>
  <text x="72" y="470" font-family="${PROSE}" font-size="30" font-weight="400" fill="${BASALT}">Free and independent; every open CVE published.</text>`);
}

// rsvg-convert reads fonts through fontconfig only: hand it TTF copies of the site's fonts.
const fontDir = mkdtempSync(join(tmpdir(), 'qw-og-'));
const fs = join(root, 'node_modules', '@fontsource-variable');
for (const f of ['archivo/files/archivo-latin-wght-normal', 'public-sans/files/public-sans-latin-wght-normal', 'jetbrains-mono/files/jetbrains-mono-latin-wght-normal']) {
  const base = f.split('/').pop();
  copyFileSync(join(fs, `${f}.woff2`), join(fontDir, `${base}.woff2`));
  execFileSync('woff2_decompress', [join(fontDir, `${base}.woff2`)]);
}
writeFileSync(join(fontDir, 'fonts.conf'), `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd"><fontconfig><dir>${fontDir}</dir><cachedir>${fontDir}/cache</cachedir></fontconfig>\n`);
const env = { ...process.env, FONTCONFIG_FILE: join(fontDir, 'fonts.conf') };
const raster = (svg, out) => execFileSync(RSVG, ['-w', '1200', '-h', '630', '-o', out], { input: svg, env });

mkdirSync(outDir, { recursive: true });
try {
  let count = 0;
  for (const app of apps.values()) {
    raster(buildSvg(app), join(outDir, `${app.slug}.png`));
    count++;
  }
  const site = siteSvg();
  writeFileSync(join(root, 'public', 'og.svg'), site);
  raster(site, join(root, 'public', 'og.png'));
  console.log(`Generated ${count} OG image(s) into public/og/ and the site card public/og.png`);
} finally {
  rmSync(fontDir, { recursive: true, force: true });
}

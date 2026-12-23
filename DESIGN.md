---
name: QuenchWorks
description: The Hejaz Survey Plate, a ruled day/night engineering-document system in Jordanian Identity Colors for a verifiable image and chart catalog.
colors:
  ink: "#eae6db"
  graphite: "#f3f0e8"
  line: "#cbc3b1"
  ash: "#333333"
  paper: "#2b2233"
  route: "#8b1e2d"
  link: "#2f5d6b"
  ink-night: "#2b2233"
  graphite-night: "#33293d"
  line-night: "#4b3f58"
  ash-night: "#d9c9b0"
  paper-night: "#eae6db"
  route-night: "#d9a36a"
  link-night: "#c9a07a"
  status-ok: "#6b7a4f"
  status-unknown: "#2f5d6b"
  status-warn: "#b9875e"
  status-bad: "#a3262f"
typography:
  display:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.75rem)"
    fontWeight: 900
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 900
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Variable, Archivo, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Public Sans Variable, Public Sans, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "normal"
  label:
    fontFamily: "JetBrains Mono Variable, JetBrains Mono, ui-monospace, SFMono-Regular, monospace"
    fontSize: "0.6875rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.1em"
rounded:
  sm: "0"
  md: "0"
  lg: "0"
  xl: "0"
spacing:
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  "2xl": "48px"
  "3xl": "64px"
components:
  button-primary:
    backgroundColor: "{colors.route}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "14px 20px"
    typography: "{typography.label}"
    shadow: "3px 3px 0 {colors.paper}"
  button-ghost:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "12px 20px"
  card:
    backgroundColor: "{colors.graphite}"
    textColor: "{colors.paper}"
    rounded: "{rounded.sm}"
    padding: "20px"
  chip:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ash}"
    rounded: "{rounded.sm}"
    padding: "2px 8px"
    typography: "{typography.label}"
  nav-link:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ash}"
    typography: "{typography.label}"
---

# Design System: QuenchWorks

## 1. Overview

**Creative North Star: "The Hejaz Survey Plate"**

QuenchWorks is a verifiable catalog, and the site is drawn as a working engineering
document: a survey plate. The plates that recorded the Hejaz Railway through Amman,
Qatrana and Ma'an were bilingual, ruled and stamped, drawn to be used rather than
admired. A station table is a service inventory, a gradient profile is a metrics
chart, a milepost is a version marker. Every claim sits next to the artifact that
proves it (a sha256 digest, a Trivy grade, a cosign signature, a live CVE count), and
the numbers are the argument.

The system is shared with mkabumattar.com (Volume 01, Brand Identity Guidelines) and
uses its palette, Jordanian Identity Colors, unchanged: ten tones, each with a role.

It refuses the category's default: a near-black page with one neon accent, monospace
everywhere and a fake terminal prompt. It also refuses the generic-SaaS playbook
(gradient hero, the hero-metric template, identical icon-card grids, glass panels).

**Four principles**
- **Measurements before adjectives.** A number a reader can check beats a sentence
  claiming competence. Every figure is derived from data, never typed by hand.
- **Ruled, never decorated.** Structure is drawn with rules and blocks. No gradient,
  no glass, no blurred shadow.
- **Read from the start margin.** A plate is read from its start edge down (the right
  edge in Arabic). Centred arrangements are reserved, not the default.
- **Mono means machine.** If a person wrote it, it is set in the reading face. If the
  system generated it, it is mono.

## 2. Colors

Tokens live in `src/styles/global.css`. The utility names predate the plate and are
kept: `ink` is the ground, `graphite` a surface, `line` a hairline, `ash` running copy,
`paper` headings and keylines, `route` the accent, `keyline` the heavy rule, `link` links.
Day follows `prefers-color-scheme: light`, night follows dark, until a visitor pins one with the
navbar toggle (stored as `qw-color-scheme`). `scheme-dark` on an element gives it the night
tokens in both themes; the footer uses it.

| Token | Day | Night |
|---|---|---|
| ink (ground) | Salt White `#eae6db` | Black Iris `#2b2233` |
| graphite (surface) | `#f3f0e8` | `#33293d` |
| line (hairline) | `#cbc3b1` | `#4b3f58` |
| ash (running copy) | Basalt, deepened to `#333333` so `ash/70` holds 4.5:1 | Amman Stone `#d9c9b0` |
| paper (headings) | Black Iris `#2b2233` | Salt White `#eae6db` |
| route (accent) | Keffiyeh Red `#8b1e2d` | Wadi Rum Sand `#d9a36a` |
| keyline (heavy rule) | Black Iris | Wadi Rum Sand |
| link | Dead Sea Blue `#2f5d6b` | Desert Camel, lifted to `#c9a07a` |

**The route-ink swap.** Keffiyeh Red measures 1.68:1 on Black Iris and Wadi Rum Sand
1.79:1 on Salt White. Neither survives the other ground, so the accent changes colour
between themes instead of changing brightness.

**Proportion.** Most of any page is plate stock. Route ink is the smallest field on the
sheet: the one primary action, the current position (active nav, selected version,
pressed filter, current page) and the route line. Never data, never numbers.

**Severity keeps its own scale**, drawn from the same palette and never the route ink.
The Tailwind `emerald`, `sky`, `amber` and `red` names are remapped in `@theme`, so
components keep their classes and `src/data/grade.ts` stays the single source of
grade to colour:

| Grade | Meaning | Day text | Night text |
|---|---|---|---|
| A+ | no findings | Olive `#4b5a32` | `#b9c891` |
| A | UNKNOWN severity only | Dead Sea Blue `#2f5d6b` | `#9fc4ce` |
| B, C | low or medium | Ochre `#7a4c12` | `#e8c77e` |
| D, F | high or critical | Red `#8f1d27` | Petra Rose, lifted to `#eba3a3` |

The letter grade and an `aria-label` always carry the same meaning as text; colour is
never the only signal.

**Contrast is measured, not typed.** `node scripts/check-contrast.mjs` reads the tokens
from `global.css` and checks every text pair in both themes against WCAG 2.1 (4.5:1 for
text, 3:1 for graphics). It exits 1 on any miss. Run it after any token edit.

## 3. Typography

| Role | Face | Use |
|---|---|---|
| Display | Archivo Variable, 800 and 900 | Station headings: H1/H2 at 900, H3/H4 at 800, tracking -0.03em to -0.015em |
| Reading | Public Sans Variable, 400 to 700 | Every paragraph, description and label a person wrote |
| Machine | JetBrains Mono Variable, 400 to 700 | Versions, digests, counts, categories, code, every stamped measurement |

All three are self-hosted through `@fontsource-variable` (wght axis only). Arabic has
no Archivo or Public Sans glyphs and falls back to the system Arabic face. Arabic text
gets no letter-spacing, because tracking pulls joined letters apart.

Any digit that can change between renders uses tabular figures.

## 4. Elevation

Flat. Depth is a block standing off the paper, never a soft glow under it. The only
shadow in the system is the stamp's hard 3px offset (`box-shadow: 3px 3px 0`), which
collapses on press as the block travels to meet it. No blur, ever.

Corner radius is zero at every step. The `--radius-*` tokens are all `0` and
`.rounded-full` is overridden, so dots and pills are square ticks. A rounded control
anywhere on the site is a private copy that needs deleting.

## 5. Components

- **The stamp (`.btn-cta`)**: the one primary action per view. Filled route ink, a mono
  uppercase label, the hard offset. Never two in a row.
- **Ghost action**: a keyline at rest, a full swap to route ink on hover. No lift, no glow.
- **Position states**: the active nav underline, the selected version, a pressed filter
  and the current page take route ink, because they mark where you are.
- **The plate (`.plate-grid`)**: a 16px fine rule and a 96px heavy division behind the
  scan profile, masked away below so the surveyed area is ruled and the margin stays paper.
- **The route**: the build pipeline is a 3px line of route ink with a square milepost
  per stage.
- **The header**: one bar with a 1px keyline rule; the current section sits on it as a 3px route bar. No blur.
  Explore, the languages and the phone menu are native popovers. Every link comes from `src/data/nav.ts`,
  which the footer reads too.
- **The footer**: the night sheet, always on Black Iris, closing with the drawing's title block.
- **The scan profile (`ScanProfile.astro`)**: images scanned per day as a line, images with a fixable CVE as
  filled steps. It is drawn once on load and read with a range input laid over it.
- **The station table (`.stations`, `src/lib/catalog-row.ts`)**: one ruled row per app. The server and the
  browser render it with the same function. No icon, because every icon would be the same one.
- **Detail pages**: `DetailHead` puts the one command at the top; facts sit in a ruled column beside the content.
- **Motion**: 150 to 350ms, CSS first, helpers in `src/lib/motion.ts`, no library. Buttons press to 0.96 and spring back; a highlight slides to its new place; rows grow from their own summary and travel when re-sorted; icons turn into their other state. Every motion retargets from what is on screen, and none runs under `prefers-reduced-motion`. No hover-only effect on touch, no glow, no count-up of numbers that do not change.
- **Dialogs**: native `<dialog>` with `showModal()`. The page behind an open dialog does not scroll (`global.css`).
- **Cards**: graphite surface, 1px hairline, square. Never a card inside a card.
- **Code blocks**: highlighted blocks in the docs stay dark in both themes, on Black Iris. A single command
  sits on a graphite surface and wraps clear of its copy button.
- **Marks**: `public/brand/logo-auto.svg` and `icon-auto.svg` carry both themes inside
  the SVG (`prefers-color-scheme`), so one file works everywhere.

## 6. Do's and Don'ts

### Do
- Spend route ink only on the primary action, the current position and the route.
- Keep the page mostly plate stock; draw separation with rules and tonal steps.
- Set machine output in JetBrains Mono with tabular figures.
- Run `node scripts/check-contrast.mjs` after touching any colour.
- Keep the severity scale separate from route ink, with the letter grade as text.

### Don't
- Don't round a corner, blur a shadow, add a gradient or a glass panel.
- Don't use route ink for numbers or data; a colour used everywhere marks nothing.
- Don't centre a page by default; read from the start margin.
- Don't track Arabic text.
- Don't add a hue outside the ten Jordanian Identity Colors (plus the derived surfaces
  and lifted night tones above).

## Motion on state changes

Theme: the new one opens as a circle from the button (`Header.astro`), 350ms, a plain swap with reduced motion. Emptied list: it folds away in 200ms, then the empty line rises (`foldAway`, `riseIn`). Inner lists: up to 18px of give at each end under the wheel (`elastic`); phones and Macs do this themselves. Format rules: checked beside the field's name while typing. No particles, swipes or hold-to-confirm: nothing here is completed, filed or deleted.

## Scan wall

The home page's first picture (`src/components/ScanWall.astro`, `src/lib/scan-wall.ts`): a column per image, a row per night, from `src/data/security-history.json`. Clean cells are a tint of the sheet, amber means 1 to 9 fixable CVEs, red 10 or more. One 2D canvas with a pixel per cell, scaled by CSS, no library. The heading and one sentence come first, and the empty corner says what it is. The lens widens the column being read; a click pins it so its link can be reached; Play runs the nights, only starts when pressed and ignores the mouse passing over. A canvas on this site has to show real data. Decoration does not earn one.

## CVE detail

`CveDetail.astro` is the one explanation of a CVE: title, text, advisory, CVSS v3 in words. The full report, the security page and the VEX pages all use it. Text is cleaned by `lib/plain.mjs` and comes from the nightly scan first, then `vex-cves.json` (OSV, `scripts/sync-vex-cves.mjs`). Rows are native `<details>`, so they open without JavaScript; a filter change moves the remaining rows with `moveRows`. A VEX statement always names its package, because the same CVE can still be open in another one.

## Relief map

The home page draws the catalog as terrain (`src/components/Catalog.astro`, `src/lib/relief.ts`): one hill per category, as high as its chart count, one contour line per five charts, every fifth line heavier. One WebGL2 fragment shader, no library, about 4 kB. It draws once when it scrolls into view, again when a hill is pointed at or focused (its apps are then named under the map), and is idle otherwise. Summits are neutral ink; red stays with the hill you point at. Reduced motion shows the finished map at once. Phones, and browsers without WebGL2, get the names and counts without the terrain.

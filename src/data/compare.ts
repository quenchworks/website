import type { Copy } from '../i18n/en/pages/compare';
import en from '../i18n/en/pages/compare';
import ar from '../i18n/ar/pages/compare';
import es from '../i18n/es/pages/compare';
// Single source of truth for the QuenchWorks-vs-providers comparison.
// Consumed by /compare (the full matrix) AND /alternative/[vendor] (one SEO
// landing per competitor), in all three site languages (en/ar/es). Keeping the
// data here means a fact is edited once and every surface (both pages, every
// language) updates together.
//
// Structure vs. translation: the `vendors` order, each row's `cells` order, and
// the neutral verdict `v` values ('Yes' | 'No' | 'Free' | 'Paid' | 'Freemium' |
// 'Varies' | 'Partial' | 'n/a') are the same across all languages; they are the
// structural keys that drive tone() and the verdict label map. Only the displayed
// prose differs per language, so every human-facing string is an `L` triple.

export type Lang = 'en' | 'ar' | 'es';
// A localized string: the same fact in each supported language.
export type L = { en: string; ar: string; es: string };
// Resolve a localized string for a language, falling back to English.
export const pick = (v: L, lang: Lang): string => v[lang];
// The same fact in each language, read from src/i18n/<lang>/pages/compare.ts.
const tr = (get: (c: Copy) => string): L => ({ en: get(en), ar: get(ar), es: get(es) });

// Vendor order; QuenchWorks stays first so it keeps the highlighted column.
// Each `cells` array below has one entry per vendor, in this same order.
// Neutral by design: vendor names are not translated.
export const vendors: string[] = ['QuenchWorks', 'Bitnami', 'Chainguard', 'Docker', 'RapidFort', 'Minimus'];

// URL slug for a vendor name (drives /alternative/<slug>).
export const vendorSlug = (name: string): string => name.toLowerCase().replace(/[^a-z0-9]+/g, '-');

// Pick a visual treatment per verdict word without adding any color accent.
export function tone(v: string): string {
  const yes = v.toLowerCase();
  if (yes === 'yes' || yes === 'free') return 'text-paper';
  // Everything else (No, Paid, Partial, Varies, Freemium, n/a, ) is muted.
  return 'text-ash';
}

// Pill treatment for a price tier; monochrome, with Free carrying the emphasis.
export function pillTone(tier: string): string {
  return tier === 'Free' ? 'border-paper/40 text-paper' : 'border-line text-ash';
}

// Verdict DISPLAY label per language, keyed by the neutral verdict `v`. English
// is identity (the verdict word is shown as-is); ar/es are harvested from the
// verdictLabel maps in the ar/es compare pages. A page renders verdictLabel[lang][cell.v].
export const verdictLabel: Record<Lang, Record<string, string>> = { en: en.verdictLabel, ar: ar.verdictLabel, es: es.verdictLabel };

// Each cell is { v: short verdict, n?: localized note }. Be factual, conservative,
// and fair. Where a fact could not be confirmed from a primary source, the verdict
// is hedged ("Varies", "Partial", ", ") with a neutral note rather than a hard claim.
export type Cell = { v: string; n?: L };
export type Row = { label: L; cells: Cell[] };

export const rows: Row[] = [
  {
    label: tr((c) => c.rows.i0.label),
    cells: [
      { v: 'Free' },
      {
        v: 'Paid',
        n: tr((c) => c.rows.i0.cells.i1.n),
      },
      {
        v: 'Freemium',
        n: tr((c) => c.rows.i0.cells.i2.n),
      },
      {
        v: 'Free',
        n: tr((c) => c.rows.i0.cells.i3.n),
      },
      {
        v: 'Varies',
        n: tr((c) => c.rows.i0.cells.i4.n),
      },
      {
        v: 'Paid',
        n: tr((c) => c.rows.i0.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i1.label),
    cells: [
      { v: 'Yes' },
      {
        v: 'No',
        n: tr((c) => c.rows.i1.cells.i1.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i1.cells.i2.n),
      },
      {
        v: 'No',
        n: tr((c) => c.rows.i1.cells.i3.n),
      },
      {
        v: 'No',
        n: tr((c) => c.rows.i1.cells.i4.n),
      },
      {
        v: 'No',
        n: tr((c) => c.rows.i1.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i2.label),
    cells: [
      {
        v: 'Yes',
        n: tr((c) => c.rows.i2.cells.i0.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i2.cells.i1.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i2.cells.i2.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i2.cells.i3.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i2.cells.i4.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i2.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i3.label),
    cells: [
      { v: 'Yes' },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i3.cells.i1.n),
      },
      { v: 'Yes' },
      { v: 'Yes' },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i3.cells.i4.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i3.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i4.label),
    cells: [
      {
        v: 'Yes',
        n: tr((c) => c.rows.i4.cells.i0.n),
      },
      { v: 'Yes' },
      { v: 'Yes' },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i4.cells.i3.n),
      },
      { v: 'Yes' },
      { v: 'Yes' },
    ],
  },
  {
    label: tr((c) => c.rows.i5.label),
    cells: [
      {
        v: 'Yes',
        n: tr((c) => c.rows.i5.cells.i0.n),
      },
      {
        v: 'Partial',
        n: tr((c) => c.rows.i5.cells.i1.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i5.cells.i2.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i5.cells.i3.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i5.cells.i4.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i5.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i6.label),
    cells: [
      { v: 'Yes' },
      { v: 'Yes' },
      { v: 'Yes' },
      { v: 'Yes' },
      {
        v: 'Varies',
        n: tr((c) => c.rows.i6.cells.i4.n),
      },
      {
        v: 'Varies',
        n: tr((c) => c.rows.i6.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i7.label),
    cells: [
      { v: 'Yes' },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i7.cells.i1.n),
      },
      {
        v: 'No',
        n: tr((c) => c.rows.i7.cells.i2.n),
      },
      { v: 'Yes' },
      {
        v: 'Partial',
        n: tr((c) => c.rows.i7.cells.i4.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i7.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i8.label),
    cells: [
      { v: 'Yes' },
      {
        v: 'Varies',
        n: tr((c) => c.rows.i8.cells.i1.n),
      },
      { v: 'n/a' },
      {
        v: 'Varies',
        n: tr((c) => c.rows.i8.cells.i3.n),
      },
      {
        v: 'n/a',
        n: tr((c) => c.rows.i8.cells.i4.n),
      },
      {
        v: 'Varies',
        n: tr((c) => c.rows.i8.cells.i5.n),
      },
    ],
  },
  {
    label: tr((c) => c.rows.i9.label),
    cells: [
      {
        v: 'Yes',
        n: tr((c) => c.rows.i9.cells.i0.n),
      },
      { v: 'Partial' },
      { v: 'Partial' },
      { v: 'Partial' },
      { v: 'Partial' },
      { v: 'Partial' },
    ],
  },
  {
    label: tr((c) => c.rows.i10.label),
    cells: [
      {
        v: 'Yes',
        n: tr((c) => c.rows.i10.cells.i0.n),
      },
      {
        v: 'Partial',
        n: tr((c) => c.rows.i10.cells.i1.n),
      },
      {
        v: 'Partial',
        n: tr((c) => c.rows.i10.cells.i2.n),
      },
      {
        v: 'Yes',
        n: tr((c) => c.rows.i10.cells.i3.n),
      },
      {
        v: 'Partial',
        n: tr((c) => c.rows.i10.cells.i4.n),
      },
      {
        v: 'Partial',
        n: tr((c) => c.rows.i10.cells.i5.n),
      },
    ],
  },
];

// The handful of things that set QuenchWorks apart, called out above the grid.
export const differentiators: { label: L; body: L }[] = [
  {
    label: tr((c) => c.differentiators.i0.label),
    body: tr((c) => c.differentiators.i0.body),
  },
  {
    label: tr((c) => c.differentiators.i1.label),
    body: tr((c) => c.differentiators.i1.body),
  },
  {
    label: tr((c) => c.differentiators.i2.label),
    body: tr((c) => c.differentiators.i2.body),
  },
  {
    label: tr((c) => c.differentiators.i3.label),
    body: tr((c) => c.differentiators.i3.body),
  },
];

// One-line, neutral snapshot per vendor (same order as `vendors`); tier drives the pill.
// `tier` is the neutral key (also feeds pillTone); the displayed tier word comes from
// verdictLabel[lang][tier]. `name` is not translated.
export const vendorMeta: { name: string; tier: string; blurb: L }[] = [
  {
    name: 'QuenchWorks',
    tier: 'Free',
    blurb: tr((c) => c.vendorMeta.QuenchWorks.blurb),
  },
  {
    name: 'Bitnami',
    tier: 'Paid',
    blurb: tr((c) => c.vendorMeta.Bitnami.blurb),
  },
  {
    name: 'Chainguard',
    tier: 'Freemium',
    blurb: tr((c) => c.vendorMeta.Chainguard.blurb),
  },
  {
    name: 'Docker',
    tier: 'Free',
    blurb: tr((c) => c.vendorMeta.Docker.blurb),
  },
  {
    name: 'RapidFort',
    tier: 'Varies',
    blurb: tr((c) => c.vendorMeta.RapidFort.blurb),
  },
  {
    name: 'Minimus',
    tier: 'Paid',
    blurb: tr((c) => c.vendorMeta.Minimus.blurb),
  },
];

// Per-vendor lead copy for the /alternative/<vendor> landing pages. Bitnami gets
// the full Broadcom-paywall narrative; the rest get a concise, factual angle.
// Keyed by vendorSlug. Anything without an entry falls back to the vendor's
// vendorMeta blurb. ar/es here were translated fresh (only en existed before).
export const vendorIntro: Record<string, { headline: L; body: L }> = {
  bitnami: {
    headline: tr((c) => c.vendorIntro.bitnami.headline),
    body: tr((c) => c.vendorIntro.bitnami.body),
  },
  chainguard: {
    headline: tr((c) => c.vendorIntro.chainguard.headline),
    body: tr((c) => c.vendorIntro.chainguard.body),
  },
  docker: {
    headline: tr((c) => c.vendorIntro.docker.headline),
    body: tr((c) => c.vendorIntro.docker.body),
  },
  rapidfort: {
    headline: tr((c) => c.vendorIntro.rapidfort.headline),
    body: tr((c) => c.vendorIntro.rapidfort.body),
  },
  minimus: {
    headline: tr((c) => c.vendorIntro.minimus.headline),
    body: tr((c) => c.vendorIntro.minimus.body),
  },
};

// UI chrome strings for the /alternative pages (reusable by /compare). Every key
// provides en/ar/es. {vendor} placeholders are filled by the page at render time.
// ar/es here were translated fresh.
export const ui: Record<string, L> = {
  eyebrow: tr((c) => c.ui.eyebrow),
  hubTitle: tr((c) => c.ui.hubTitle),
  hubIntro: tr((c) => c.ui.hubIntro),
  leads: tr((c) => c.ui.leads),
  holdsUp: tr((c) => c.ui.holdsUp),
  fullComparison: tr((c) => c.ui.fullComparison),
  browseCharts: tr((c) => c.ui.browseCharts),
  migrate: tr((c) => c.ui.migrate),
  featureByFeature: tr((c) => c.ui.featureByFeature),
  conservative: tr((c) => c.ui.conservative),
  ctaTitle: tr((c) => c.ui.ctaTitle),
  ctaBody: tr((c) => c.ui.ctaBody),
  migrationGuide: tr((c) => c.ui.migrationGuide),
  closelyMatched: tr((c) => c.ui.closelyMatched),
  noParity: tr((c) => c.ui.noParity),
  hubCtaTitle: tr((c) => c.ui.hubCtaTitle),
  hubCtaBody: tr((c) => c.ui.hubCtaBody),
  browseAll: tr((c) => c.ui.browseAll),
  fullTable: tr((c) => c.ui.fullTable),
};

// Thematic groups for the /compare matrix. Titles are localized; membership is
// by row index into `rows`, so it stays correct as labels are translated.
export const groupTitles: L[] = [
  tr((c) => c.groupTitles.i0),
  tr((c) => c.groupTitles.i1),
  tr((c) => c.groupTitles.i2),
  tr((c) => c.groupTitles.i3),
];
// One group index (into groupTitles) per row, in the same order as `rows`.
export const rowGroupIndex: number[] = [0, 1, 1, 2, 2, 2, 1, 3, 3, 3, 0];

// The honest counterweight to `differentiators`: what QuenchWorks does not offer.
// Keep each item true today; drop one the moment it stops being true.
export const shortfallsHeading: L = tr((c) => c.shortfallsHeading);

export const shortfalls: { label: L; body: L }[] = [
  {
    label: tr((c) => c.shortfalls.i0.label),
    body: tr((c) => c.shortfalls.i0.body),
  },
  {
    label: tr((c) => c.shortfalls.i1.label),
    body: tr((c) => c.shortfalls.i1.body),
  },
  {
    label: tr((c) => c.shortfalls.i2.label),
    body: tr((c) => c.shortfalls.i2.body),
  },
  {
    label: tr((c) => c.shortfalls.i3.label),
    body: tr((c) => c.shortfalls.i3.body),
  },
];

// Live numbers under the intro. {n} placeholders are filled at build time.
export const liveCopy: Record<string, L> = {
  images: tr((c) => c.liveCopy.images),
  charts: tr((c) => c.liveCopy.charts),
  fixable: tr((c) => c.liveCopy.fixable),
  scanned: tr((c) => c.liveCopy.scanned),
  report: tr((c) => c.liveCopy.report),
};

// Per-vendor migration: shared steps every move follows, then what differs for that vendor.
// `from` is the reference shape people run today; facts a reader can check themselves are
// shown as commands (docker inspect) instead of claims about another vendor's images.
export const migrateSteps: { title: L; body: L }[] = [
  {
    title: tr((c) => c.migrateSteps.i0.title),
    body: tr((c) => c.migrateSteps.i0.body),
  },
  {
    title: tr((c) => c.migrateSteps.i1.title),
    body: tr((c) => c.migrateSteps.i1.body),
  },
  {
    title: tr((c) => c.migrateSteps.i2.title),
    body: tr((c) => c.migrateSteps.i2.body),
  },
  {
    title: tr((c) => c.migrateSteps.i3.title),
    body: tr((c) => c.migrateSteps.i3.body),
  },
  {
    title: tr((c) => c.migrateSteps.i4.title),
    body: tr((c) => c.migrateSteps.i4.body),
  },
];

export const vendorMigration: Record<string, { from: string; notes: L[]; guide?: string }> = {
  bitnami: {
    from: 'oci://registry-1.docker.io/bitnamicharts/redis  /  docker.io/bitnami/redis',
    guide: '/docs/migrate',
    notes: [
      tr((c) => c.vendorMigration.bitnami.notes.i0),
    ],
  },
  chainguard: {
    from: 'cgr.dev/chainguard/redis:latest',
    notes: [
      tr((c) => c.vendorMigration.chainguard.notes.i0),
      tr((c) => c.vendorMigration.chainguard.notes.i1),
    ],
  },
  docker: {
    from: 'dhi.io/redis:<version>',
    notes: [
      tr((c) => c.vendorMigration.docker.notes.i0),
      tr((c) => c.vendorMigration.docker.notes.i1),
    ],
  },
  rapidfort: {
    from: '<your RapidFort image>',
    notes: [
      tr((c) => c.vendorMigration.rapidfort.notes.i0),
    ],
  },
  minimus: {
    from: '<your Minimus image>',
    notes: [
      tr((c) => c.vendorMigration.minimus.notes.i0),
    ],
  },
};

export const migrateUi: Record<string, L> = {
  title: tr((c) => c.migrateUi.title),
  before: tr((c) => c.migrateUi.before),
  after: tr((c) => c.migrateUi.after),
  differs: tr((c) => c.migrateUi.differs),
  guide: tr((c) => c.migrateUi.guide),
  help: tr((c) => c.migrateUi.help),
};

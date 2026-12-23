// Catalog item text (image and chart summaries, chart descriptions, roadmap notes) for every
// language, read from <lang>/summaries.ts. English builds from the data files; ar and es
// translate the same keys.
import type { Lang } from './ui';
import en from './en/summaries';
import ar from './ar/summaries';
import es from './es/summaries';

/** The kinds of catalog text we localize. Keys differ per kind:
 *  - images / charts / chartsDescription -> keyed by slug
 *  - roadmap -> keyed by the item `name`
 */
export type ContentKind = 'images' | 'charts' | 'chartsDescription' | 'roadmap';

type Dict = Record<ContentKind, Record<string, string>>;

const dicts: Record<Lang, Dict> = { en, ar: ar as Dict, es: es as Dict };

/** The translation; a chart described with its image's own words takes the image's translation. */
const local = (lang: Lang, kind: ContentKind, key: string): string | undefined =>
  dicts[lang][kind][key] || (kind === 'charts' && dicts.en.charts[key] === dicts.en.images[key] ? dicts[lang].images[key] : undefined);

/** Catalog item text in `lang`; a key the locale has not translated yet reads the English entry. */
export function localizedSummary(lang: Lang, kind: ContentKind, key: string): string {
  return local(lang, kind, key) || dicts.en[kind][key];
}

/** False when `localizedSummary` falls back to English, so the page can mark that text as English. */
export const translated = (lang: Lang, kind: ContentKind, key: string): boolean => lang === 'en' || !!local(lang, kind, key);

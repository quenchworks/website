// i18n for the catalog CATEGORY NAMES. The English category string (e.g.
// "Databases & engines") stays the underlying data/filter/slug key everywhere;
// these dictionaries provide DISPLAY-ONLY translations for the /ar and /es
// locales. English (en) and any missing key pass through unchanged.
//
// NOTE: the ar/es strings below are INITIAL translations and should be reviewed
// by a native speaker before launch. Acronyms (AI, CI/CD, PaaS, GitOps, Git)
// are intentionally kept; only the descriptive parts are translated.

import ar from './ar/categories';
import es from './es/categories';

export const categoryNames: Record<'ar' | 'es', Record<string, string>> = { ar, es };

/**
 * Display-only localized category name. Returns the translated string for the
 * given language, or the English value unchanged for `en` (the default locale)
 * or any key/locale without a translation. The English string remains the
 * source of truth and filter/slug key everywhere.
 */
export function categoryName(lang: string, en: string): string {
  return categoryNames[lang as 'ar' | 'es']?.[en] ?? en;
}

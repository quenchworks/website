// Display names for the catalog categories, read from <lang>/categories.ts. The English name
// stays the data, filter and slug key everywhere; this only changes what is shown.
import type { Lang } from './ui';
import en from './en/categories';
import ar from './ar/categories';
import es from './es/categories';

export const categoryNames: Record<Lang, Record<string, string>> = { en, ar, es };

/** The category's display name in `lang`; an untranslated name reads the English entry. */
export function categoryName(lang: string, key: string): string {
  return categoryNames[lang as Lang]?.[key] || categoryNames.en[key] || key;
}

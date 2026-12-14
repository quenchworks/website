// i18n entry point: the languages, the merged UI dictionary and the helpers.
// Strings live in src/i18n/<lang>/<area>.ts; add every new key to all three languages.
import en from './en';
import ar from './ar';
import es from './es';

export const languages = { en: 'English', ar: 'العربية', es: 'Español' } as const;

export const defaultLang = 'en' as const;

/** Open Graph locale tag per language. */
export const ogLocales = { en: 'en_US', ar: 'ar_AR', es: 'es_ES' } as const;

export type Lang = keyof typeof languages;

export const rtlLangs: Lang[] = ['ar'];

export const ui = { en, ar, es } as const;

/** Pull the active locale from the first path segment. Defaults to `en`. */
export function getLangFromUrl(url: URL): Lang {
  const [, seg] = url.pathname.split('/');
  if (seg in ui) return seg as Lang;
  return defaultLang;
}

/** Returns a translator that falls back to the default language per key. */
export function useTranslations(lang: Lang) {
  return function t(key: keyof (typeof ui)[typeof defaultLang]): string {
    return ui[lang][key] ?? ui[defaultLang][key];
  };
}

/**
 * Prefix an internal, root-relative path with the active locale so links inside
 * /ar and /es pages stay in-locale. Leaves `en` (default, no prefix), external
 * URLs, anchors, and mailto/tel untouched. Use it on every internal href in a
 * page/component that can render under a locale:
 *   const l = localizeUrl.bind(null, lang);  href={l('/docs/sbom')}
 */
export function localizeUrl(lang: Lang, path: string): string {
  if (lang === defaultLang) return path;
  if (!path.startsWith('/') || path.startsWith('//')) return path; // external / anchor / relative
  if (path === `/${lang}` || path.startsWith(`/${lang}/`)) return path; // already localized
  return `/${lang}${path}`;
}

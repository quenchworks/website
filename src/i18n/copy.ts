// Page and component copy lives in src/i18n/<lang>/pages/<name>.ts, one file per language.
// Every language must have the file: a missing one fails the build instead of showing English.
import type { Lang } from './ui';

const files = import.meta.glob<{ default: unknown }>('./*/pages/*.ts', { eager: true });

export function pageCopy<T>(name: string, lang: Lang): T {
  const file = files[`./${lang}/pages/${name}.ts`];
  if (!file) throw new Error(`missing copy: src/i18n/${lang}/pages/${name}.ts`);
  return file.default as T;
}

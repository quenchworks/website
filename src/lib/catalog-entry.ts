// Turns a catalog entry into the flat row that src/lib/catalog-row.ts renders. Runs at build time only.
import type { AhFacts } from '../data/artifacthub';
import { canonicalVersions } from '../data/images';
import { supportOf, supportKey } from '../data/support';
import { cardSummary } from '../data/truncate';
import { categoryName } from '../i18n/categories';
import { localizedSummary, translated } from '../i18n/content';
import { useTranslations } from '../i18n/ui';
import type { CatalogEntry, RowStrings } from './catalog-row';

type Lang = Parameters<typeof useTranslations>[0];

export function toEntry(e: any, kind: 'charts' | 'images', live: AhFacts | undefined, lang: Lang): CatalogEntry {
  const t = useTranslations(lang);
  const isImages = kind === 'images';
  const tags = isImages ? canonicalVersions(e.versions) : [];
  const support = supportOf(e.slug);
  return {
    slug: e.slug,
    name: e.name,
    category: e.category,
    categoryLabel: categoryName(lang, e.category),
    tier: e.tier,
    license: e.license,
    status: e.status ?? 'available',
    summary: cardSummary(localizedSummary(lang, kind, e.slug)),
    english: !translated(lang, kind, e.slug) || undefined,
    version: isImages ? (tags[0]?.version ?? live?.appVersion ?? e.version ?? null) : (live?.version ?? e.chartVersion ?? null),
    appVersion: isImages ? null : (live?.appVersion ?? e.appVersion ?? null),
    caution: !!e.caution,
    // charts only: installs CRDs, its own or a component's (stacks pass it in precomputed)
    operator: !isImages && !!(e.operator || e.crds?.length),
    size: tags[0]?.size ?? null,
    versionCount: tags.length,
    updated: tags.map((v) => v.published ?? '').sort().at(-1)?.slice(0, 10) || null,
    cveTotal: live?.securityTotal ?? null,
    cveGrade: live?.security?.grade ?? null,
    cveFixable: live?.security?.fixable ?? null,
    rebuilt: (isImages && live?.security?.rebuilt) || undefined,
    supportLabel: support ? t(supportKey(support.state).label) : null,
    supportNote: support ? t(supportKey(support.state).note) : null,
  };
}

export function rowStrings(lang: Lang): RowStrings {
  const t = useTranslations(lang);
  return {
    planned: t('catalog.list.badgePlanned'),
    operator: t('catalog.list.badgeOperator'),
    unscanned: t('catalog.list.badgeCve'),
    rebuilt: t('catalog.list.rebuilt'),
    rebuiltNote: t('catalog.list.rebuiltNote'),
    versions: t('catalog.list.versions'),
    fixable: t('catalog.fixable'),
    app: t('catalog.list.appV'),
  };
}

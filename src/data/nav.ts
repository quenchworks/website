// Every section of the site, once. The navbar, its Explore panel, the phone menu and the footer all read this.
import { availableCount } from './images';
import { chartCount, operatorCharts } from './charts';
import { STACKS } from './stacks';
import { vex } from './vex';
import { pageCopy } from '../i18n/copy';
import type { Copy } from '../i18n/en/pages/projects';
import { getRelativeLocaleUrl } from 'astro:i18n';
import { languages, localizeUrl, useTranslations } from '../i18n/ui';

export interface NavLink { label: string; href: string; count?: number }

/** This page in each language. Pages of older chart versions exist in English only, so the others get the chart's page. */
export function localeLinks(lang: string, pathname: string) {
  const path = pathname.replace(/^\/(ar|es)(?=\/|$)/, '') || '/';
  const chart = path.match(/^(\/charts\/(?!page\/|category\/)[^/]+)\/\d/)?.[1];
  return (Object.keys(languages) as (keyof typeof languages)[]).map((code) => ({
    code,
    name: languages[code],
    href: getRelativeLocaleUrl(code, chart && code !== 'en' ? chart : path),
    current: code === lang,
  }));
}

export function siteNav(lang: Parameters<typeof useTranslations>[0]) {
  const t = useTranslations(lang);
  const l = (p: string) => localizeUrl(lang, p);
  const images: NavLink = { label: t('nav.images'), href: l('/images'), count: availableCount };
  const charts: NavLink = { label: t('nav.charts'), href: l('/charts'), count: chartCount };
  const stacks: NavLink = { label: t('nav.stacks'), href: l('/stacks'), count: STACKS.length };
  const docs: NavLink = { label: t('nav.docs'), href: l('/docs') };
  const security: NavLink = { label: t('nav.security'), href: l('/security') };
  const groups: { title: string; links: NavLink[] }[] = [
    {
      title: t('nav.catalog'),
      links: [
        images,
        charts,
        stacks,
        { label: t('nav.operators'), href: l('/operators'), count: operatorCharts.length },
        { label: t('nav.vex'), href: l('/vex'), count: vex.length },
        { label: t('nav.compare'), href: l('/compare') },
        { label: t('nav.alternatives'), href: l('/alternative') },
      ],
    },
    {
      title: t('footer.developers'),
      links: [
        docs,
        { label: t('nav.howItWorks'), href: l('/how-it-works') },
        { label: t('nav.api'), href: l('/api/docs') },
        { label: t('nav.apiReference'), href: l('/api/reference') },
        { label: t('nav.extension'), href: l('/extension') },
        { label: t('nav.faq'), href: l('/faq') },
      ],
    },
    {
      title: t('nav.tools'),
      links: [
        ...pageCopy<Copy>('projects', lang).items.map((p) => ({ label: p.name, href: l(`/projects/${p.slug}`) })),
        { label: t('nav.projects'), href: l('/projects') },
      ],
    },
    {
      title: t('footer.project'),
      links: [
        security,
        { label: t('nav.roadmap'), href: l('/roadmap') },
        { label: t('nav.changelog'), href: l('/changelog') },
        { label: t('nav.about'), href: l('/about') },
        { label: t('nav.identity'), href: l('/identity') },
      ],
    },
  ];
  return { bar: [images, charts, stacks, docs, security], groups };
}

import { esc } from './catalog-row';

/** slug, name, date, statements as [CVE, index of its reason in `reasons`, package, other names of the CVE] */
export type VexRow = [slug: string, name: string, date: string, statements: [cve: string, reason: number, pkg: string, alias?: string][]];
/** `open`: CVE -> the images that still carry it in the last scan, and in which package. */
export interface VexIndex { reasons: string[]; rows: VexRow[]; titles: Record<string, string>; open: Record<string, [slug: string, name: string, pkg: string][]> }
/** Does a statement carry this (part of an) ID, under any of its names? */
export const names = ([cve, , , alias = '']: VexRow[3][number], q: string) => `${cve} ${alias}`.toLowerCase().includes(q);
export interface VexStrings { statement: string; statements: string; more: string; alsoOpen: string; reasons: string[] }

const SHOWN = 4;

/** One ruled row. With a query, the statements that match it come first, marked and with their reason. */
export function vexRow([slug, name, date, all]: VexRow, base: string, s: VexStrings, q = '', open: VexIndex['open'] = {}): string {
  const hits = q ? all.filter((x) => names(x, q)) : [];
  const list = (hits.length ? hits : all).slice(0, SHOWN);
  const rest = all.length - list.length;
  const cves = list.map(([cve, r, pkg, alias]) => { const still = open[cve]?.find(([at]) => at === slug); return hits.length
    ? `<span class="block"><mark class="whitespace-nowrap font-mono" dir="ltr">${esc(cve)}</mark>${alias ? ` <span class="font-mono text-xs" dir="ltr">${esc(alias)}</span>` : ''} <span class="font-mono text-xs text-paper" dir="ltr">${esc(pkg)}</span>: ${esc(s.reasons[r] ?? '')}${still ? `. ${esc(s.alsoOpen.replace('{pkg}', still[2]))}` : ''}</span>`
    : `<span class="whitespace-nowrap font-mono text-xs" dir="ltr">${esc(cve)}</span>`; }).join(' ');
  return `<li id="v-${slug}" class="station vex-row group">
    <h2 class="min-w-0 break-words text-base leading-tight"><a href="${base}/${slug}/${hits.length ? `#${esc(hits[0][0])}` : ''}" data-app class="after:absolute after:inset-0 group-hover:text-route">${esc(name)}</a></h2>
    <p class="vex-cves text-sm leading-relaxed text-ash">${cves}${rest > 0 ? ` <span class="whitespace-nowrap text-xs">+${rest} ${esc(s.more)}</span>` : ''}</p>
    <p class="text-xs tabular-nums text-ash"><span class="font-mono text-paper">${all.length}</span> ${esc(all.length === 1 ? s.statement : s.statements)}</p>
    <time datetime="${date}" class="vex-date font-mono text-xs tabular-nums text-ash" dir="ltr">${date}</time>
  </li>`;
}

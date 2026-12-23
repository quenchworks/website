// One catalog row, as HTML. The server renders the first page with it and the browser renders filtered and sorted
// results with it, so the two cannot drift. Keep it free of data imports: it ships to the browser.
import { gradeTone, GRADE_CHIP } from '../data/grade';

export interface CatalogEntry {
  slug: string;
  name: string;
  category: string;
  categoryLabel: string;
  tier: string;
  license: string;
  status: string;
  summary: string;
  /** The summary has no translation yet and is shown in English. */
  english?: boolean;
  version: string | null;
  appVersion: string | null;
  caution: boolean;
  operator: boolean;
  size: string | null;
  versionCount: number;
  /** ISO day of the newest build, images only. */
  updated: string | null;
  cveTotal: number | null;
  cveGrade: string | null;
  cveFixable: number | null;
  /** Rebuilt since the last scan: the old grade says nothing about this build. */
  rebuilt?: boolean;
  supportLabel: string | null;
  supportNote: string | null;
}
export interface RowStrings { planned: string; operator: string; unscanned: string; rebuilt: string; rebuiltNote: string; fixable: string; versions: string; app: string }

export const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const CHIP = 'inline-flex shrink-0 items-center justify-center border px-2 py-0.5 font-mono text-xs font-semibold tabular-nums';

/** Trivy grade first, then the number of findings. A held or end-of-life entry shows that instead. */
export function gradeChip(e: CatalogEntry, s: RowStrings): string {
  if (e.status !== 'available') return `<span class="${CHIP} border-line text-ash">${esc(s.planned)}</span>`;
  if (e.supportLabel) {
    const note = esc(e.supportNote ?? '');
    return `<span class="${CHIP} border-line text-ash" title="${note}">${esc(e.supportLabel)}</span>`;
  }
  const total = e.cveTotal;
  if (total === null && !e.cveGrade) return `<span class="${CHIP} border-line text-ash">${esc(s.unscanned)}</span>`;
  const has = (total ?? 0) > 0;
  if (e.rebuilt && has) return `<span class="${CHIP} border-line text-ash" title="${esc(s.rebuiltNote)}">${esc(s.rebuilt)}</span>`;
  const grade = e.cveGrade ?? (has ? null : 'A+');
  const title = esc(
    `Trivy ${grade ?? '-'} · ${total ?? 0} CVE${e.cveFixable ? ` · ${e.cveFixable} ${s.fixable}` : ''}`,
  );
  const label = grade ? `${grade}${has ? `&nbsp;·&nbsp;${total}` : ''}` : `${total}&nbsp;CVE${total === 1 ? '' : 's'}`;
  return `<span class="${CHIP} ${GRADE_CHIP[gradeTone(grade, has)]}" dir="ltr" role="img" aria-label="${title}" title="${title}">${label}</span>`;
}

export function rowHTML(e: CatalogEntry, itemBase: string, s: RowStrings): string {
  const live = e.status === 'available';
  const name = live
    ? `<a href="${itemBase}/${e.slug}" data-app class="after:absolute after:inset-0 group-hover:text-route">${esc(e.name)}</a>`
    : esc(e.name);
  const facts = [
    e.version ? `<span class="text-paper">${esc(e.version)}</span>` : '',
    e.appVersion ? `<span>${esc(s.app)}${esc(e.appVersion)}</span>` : '',
    e.size ? `<span>${esc(e.size)}</span>` : '',
    e.versionCount > 1 ? `<span>${e.versionCount} ${esc(s.versions)}</span>` : '',
  ].filter(Boolean).join('');
  return `<li id="${e.slug}" class="station group">
    <div class="min-w-0">
      <h2 class="break-words text-base leading-tight">${name}</h2>
      <p class="mt-1 text-xs text-ash">${esc(e.categoryLabel)}${e.operator ? ` · ${esc(s.operator)}` : ''}</p>
    </div>
    <p class="station-summary text-sm leading-snug text-ash" dir="auto"${e.english ? ' lang="en"' : ''}>${esc(e.summary)}</p>
    <p class="station-facts font-mono text-xs tabular-nums text-ash" dir="ltr">${facts}</p>
    <p class="station-license text-xs ${e.caution ? 'text-amber-400' : 'text-ash'}">${e.license === 'Unknown' ? '' : `<bdi>${esc(e.license)}</bdi>`}</p>
    <p class="station-grade">${gradeChip(e, s)}</p>
  </li>`;
}

// What a CVE is, by ID: the nightly scan's own text first, then OSV's for the ones only our VEX files name.
import { plain } from '../lib/plain.mjs';
import security from './security.json';
import described from './vex-cves.json';

export interface CveInfo {
  title?: string | null;
  desc?: string | null;
  url?: string | null;
  modified?: string | null;
  cvss?: { source: string; vector: string; score: number | null } | null;
}
const CUT = /(\.\.\.|…)$/;
export const cveInfo = new Map<string, CveInfo>(Object.entries(described as Record<string, CveInfo>));
for (const rec of Object.values(security as unknown as Record<string, { cves?: (CveInfo & { id: string })[] }>))
  for (const c of rec.cves ?? []) {
    const osv = cveInfo.get(c.id)?.title;
    if (!c.desc && osv) continue;
    // the scan cuts long titles short: take OSV's, or let the description speak
    const title = !CUT.test(c.title ?? '') ? c.title : osv && !CUT.test(osv) ? osv : null;
    cveInfo.set(c.id, { ...c, title: title?.replace(/`/g, ''), desc: c.desc && plain(c.desc) });
  }

const BANDS = [[9, 'CRITICAL'], [7, 'HIGH'], [4, 'MEDIUM'], [0.1, 'LOW']] as const;
/** The CVSS severity word for a score. */
export const band = (score: number) => BANDS.find(([min]) => score >= min)?.[1] ?? 'NONE';

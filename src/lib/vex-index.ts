// What the VEX page searches: every statement, and every CVE the last scan still found open.
import { productLabel, vex, type VexStatement } from '../data/vex';
import { listedImages } from '../data/images';
import { counted } from '../data/support';
import { cveInfo } from '../data/cves';
import security from '../data/security.json';
import type { VexIndex } from './vex-row';

const reasons = [...new Set(vex.flatMap((e) => e.statements.map((s) => s.justification ?? s.status)))].sort();
const names = new Map(listedImages.map((i) => [i.slug, i.name]));
const open: VexIndex['open'] = {};
for (const [slug, rec] of Object.entries(security as unknown as Record<string, { cves?: { id: string; pkg?: string }[] }>))
  if (counted(slug) && names.has(slug))
    for (const c of rec.cves ?? []) if (!open[c.id]?.some(([at]) => at === slug)) (open[c.id] ??= []).push([slug, names.get(slug)!, c.pkg ?? '']);

const pkgs = (s: VexStatement) => [...new Set(s.products.map((p) => productLabel(p['@id'])))];

export const vexIndex: VexIndex = {
  reasons,
  rows: vex
    .toSorted((a, b) => a.name.localeCompare(b.name))
    .map((e) => [e.slug, e.name, e.date, e.statements.map((s) => [s.vulnerability.name, reasons.indexOf(s.justification ?? s.status), pkgs(s).slice(0, 2).join(', '), ...(s.vulnerability.aliases ? [s.vulnerability.aliases.join(' ')] as [string] : [])])]),
  open,
  titles: Object.fromEntries([...cveInfo].flatMap(([id, c]) => (c.title ? [[id, c.title]] : []))),
};
/** CVEs that some image rules out: in how many images, and for which packages. */
export const ruledOut = new Map<string, { images: Set<string>; pkgs: Set<string> }>();
for (const [slug, , , all] of vexIndex.rows)
  for (const [id, , pkg] of all) {
    const r = ruledOut.get(id) ?? { images: new Set(), pkgs: new Set() };
    r.images.add(slug);
    r.pkgs.add(pkg.replace(/[ @]v?[\d].*$/, ''));
    ruledOut.set(id, r);
  }

// Catalog-wide numbers from the committed scan. Images only: a stack chart has no image of its own, so adding
// stacks would count the images they share again. Held and end-of-life images stay out (src/data/support.ts).
import snapshot from './security.json';
import { counted } from './support';

type Rec = { total: number; fixable: number; cves?: { id: string }[] };
const recs = Object.entries(snapshot as unknown as Record<string, Rec>)
  .filter(([slug]) => counted(slug))
  .map(([, r]) => r);

/** One finding is one CVE in one image, so a glibc CVE counts once per image that carries it. */
export const openFindings = recs.reduce((n, r) => n + r.total, 0);
export const fixableFindings = recs.reduce((n, r) => n + r.fixable, 0);
export const imagesToRebuild = recs.filter((r) => r.fixable > 0).length;
export const distinctCves = new Set(recs.flatMap((r) => (r.cves ?? []).map((c) => c.id))).size;

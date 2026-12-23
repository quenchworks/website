// Shape + ranking for the catalog search suggestions. Imported by BOTH the
// build-time index (src/pages/suggest/[lang].json.ts) and the client-side
// dropdown (CatalogList.astro's script), so the row layout and the match order
// can never drift apart. Same pattern as src/data/grade.ts, which CatalogList
// already imports into its client script for exactly this reason.
//
// Runnable check: `node scripts/check-suggest.mjs`.

/** 0 = image, 1 = chart. */
export type SuggestKind = 0 | 1;

/**
 * One suggestion, POSITIONAL on purpose: 380-odd rows as `{key: value}` objects
 * costs roughly twice the bytes, nearly all of it repeated key names.
 *
 *   [kind, slug, name (0 when identical to slug), category label, summary snippet]
 */
export type SuggestRow = [SuggestKind, string, string | 0, string, string];

/** Enough for a one-line dropdown subtitle, and the haystack for summary matches. */
export const SUGGEST_SNIPPET = 90;

/** One character matches most of the catalog; two is where a suggestion means something. */
export const SUGGEST_MIN = 2;

/** Suggestions shown at once. */
export const SUGGEST_MAX = 8;

/** Most rows omit `name` because it equals `slug`. */
export const suggestName = (r: SuggestRow): string => (r[2] === 0 ? r[1] : r[2]);

/** What people type -> the slug they mean, or the word the catalog uses. */
const ALIAS: Record<string, string> = {
  postgres: 'postgresql', pg: 'postgresql', psql: 'postgresql', nodejs: 'node', 'node.js': 'node', golang: 'go', mongo: 'mongodb',
  k8s: 'kubernetes', otel: 'opentelemetry', java: 'jdk', py: 'python', maria: 'mariadb', kube: 'kubernetes',
};

function rank(r: SuggestRow, q: string): number {
  const n = suggestName(r).toLowerCase();
  const slug = r[1];
  if (n === q || slug === q) return 0;
  if (n.startsWith(q) || slug.startsWith(q)) return 1;
  if (n.includes(q) || slug.includes(q)) return 2;
  if (r[3].toLowerCase().includes(q)) return 3;
  if (r[4].toLowerCase().includes(q)) return 4;
  return -1;
}

/**
 * Match rank for a lowercased query, lower is better:
 * name or slug exact → prefix → substring → category → summary. -1 = no match.
 * An alias counts as if the real name was typed. Of several words, each one has to match.
 */
export function suggestScore(r: SuggestRow, q: string): number {
  const found = [q, ALIAS[q]].filter(Boolean).map((x) => rank(r, x)).filter((x) => x >= 0);
  if (found.length) return Math.min(...found);
  const words = q.split(/\s+/);
  if (words.length < 2) return -1;
  const each = words.map((w) => suggestScore(r, w));
  return each.includes(-1) ? -1 : Math.max(...each);
}

/** Edits between two words, a swap of neighbours counting as one. */
function edits(a: string, b: string): number {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i, ...new Array<number>(b.length).fill(0)]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + Number(a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/** What a misspelt query most likely meant ("postgers" -> postgresql), or undefined. One edit up to five letters, then two. */
export function nearest(names: Iterable<string>, q: string): string | undefined {
  if (q.length < 4) return;
  let best: string | undefined, least = q.length > 5 ? 3 : 2;
  for (const name of [...Object.keys(ALIAS), ...names]) {
    const n = name.toLowerCase();
    if (Math.abs(n.length - q.length) >= least) continue;
    const e = edits(q, n);
    if (e < least) [best, least] = [ALIAS[n] ?? n, e];
  }
  return best;
}

/** Names common enough to have a nickname: "postgre" means PostgreSQL, not PostgREST. */
const KNOWN = new Set(Object.values(ALIAS));
const known = (n: string) => (KNOWN.has(n.toLowerCase()) ? 0 : 1);

/** Best match first; then a well-known name; then the shorter one, closest to what was typed; then A to Z, so nothing reshuffles. */
export const byMatch = (a: { s: number; n: string }, b: { s: number; n: string }) =>
  a.s - b.s || known(a.n) - known(b.n) || a.n.length - b.n.length || a.n.localeCompare(b.n);

/**
 * The best `limit` matches for `q` (must already be lowercased and trimmed).
 * Ties break, in order:
 *   1. toward `prefer`, the kind of catalog the user is already browsing;
 *   2. shorter name first, i.e. the name closest to what was typed, so
 *      "postgres" leads with PostgreSQL rather than postgres-exporter;
 *   3. alphabetically, so the list never reshuffles between keystrokes.
 */
export function rankSuggestions(
  rows: SuggestRow[],
  q: string,
  prefer: SuggestKind,
  limit = SUGGEST_MAX,
): SuggestRow[] {
  const found = rows
    .map((r) => ({ r, s: suggestScore(r, q), n: suggestName(r) }))
    .filter((x) => x.s >= 0)
    .sort(
      (a, b) =>
        a.s - b.s ||
        known(a.n) - known(b.n) ||
        (a.r[0] === prefer ? 0 : 1) - (b.r[0] === prefer ? 0 : 1) ||
        byMatch(a, b),
    )
    .slice(0, limit)
    .map((x) => x.r);
  const meant = found.length ? undefined : nearest(rows.map(suggestName), q);
  return meant ? rankSuggestions(rows, meant, prefer, limit) : found;
}

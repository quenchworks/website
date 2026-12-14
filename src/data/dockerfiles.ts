// Thin loader for the best-practice, runtime-specific Dockerfiles shown on the
// /images/<slug> detail pages. The Dockerfile bodies live as real, lintable,
// syntax-highlightable files under ./dockerfiles/<slug>.dockerfile; this module
// only pairs each one with its localized one-line note and exposes a lookup.

/** One version variant of a runtime's best-practice Dockerfile. */
export interface DockerfileVariant {
  /** The version tag this Dockerfile is pinned to (e.g. "3.14"). */
  version: string;
  /** The complete Dockerfile, rendered with Expressive Code as a `dockerfile` block. */
  code: string;
}

export interface DockerfileEntry {
  /** One-line explanation of the approach for this runtime, shown above the block. */
  note: string;
  /** One Dockerfile per supported version tag, newest first (first = default tab). */
  variants: DockerfileVariant[];
}

import type { Lang } from '../i18n/ui';
import en from '../i18n/en/runtime-notes';
import ar from '../i18n/ar/runtime-notes';
import es from '../i18n/es/runtime-notes';

// The note above each Dockerfile, per language (src/i18n/<lang>/runtime-notes.ts).
const NOTES: Record<Lang, Record<string, string>> = { en, ar, es };

// Eagerly load every Dockerfile body as raw text, keyed by slug (basename).
// Eagerly load every real per-version Dockerfile body as raw text. The layout is
// ./dockerfiles/<slug>/<version>.dockerfile, one directory per runtime, one
// file per supported version with the version baked in literally (no templating).
const rawBodies = import.meta.glob('./dockerfiles/**/*.dockerfile', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

// slug -> (version -> code). Parsed straight from the path: the parent directory
// is the slug, the basename (minus .dockerfile) is the version tag.
const bodies: Record<string, Record<string, string>> = {};
for (const [path, code] of Object.entries(rawBodies)) {
  const parts = path.split('/');
  const version = parts[parts.length - 1].replace(/\.dockerfile$/, '');
  const slug = parts[parts.length - 2];
  if (!slug || !version) continue;
  (bodies[slug] ??= {})[version] = code;
}

// Version-aware DESCENDING compare: split each version on '.', compare segment
// by segment numerically (so 3.14 > 3.9 > 3.13... no: 3.14 > 3.13 > 3.9). A
// non-numeric segment (e.g. "latest") has no numeric value and sorts last.
function compareVersionsDesc(a: string, b: string): number {
  const pa = a.split('.');
  const pb = b.split('.');
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const sa = pa[i];
    const sb = pb[i];
    const na = sa === undefined ? -Infinity : Number(sa);
    const nb = sb === undefined ? -Infinity : Number(sb);
    const aNum = Number.isNaN(na) ? null : na;
    const bNum = Number.isNaN(nb) ? null : nb;
    // Non-numeric (e.g. "latest") sorts last among siblings.
    if (aNum === null && bNum === null) {
      if (sa === sb) continue;
      return sa < sb ? 1 : -1;
    }
    if (aNum === null) return 1; // a is non-numeric → after b
    if (bNum === null) return -1; // b is non-numeric → after a
    if (aNum !== bNum) return bNum - aNum; // larger number first (descending)
  }
  return 0;
}

/**
 * The best-practice Dockerfile(s) for a runtime slug, or null if none is defined.
 *
 * File-driven: the variants are exactly the per-version files on disk under
 * ./dockerfiles/<slug>/, newest first. The files are generated (one per canonical
 * published version, with full-version FROM tags) by scripts/gen-dockerfiles.mjs,
 * so the tabs match the version pages and every FROM tag resolves to a real image.
 */
export function dockerfileFor(slug: string, lang: Lang): DockerfileEntry | null {
  const files = bodies[slug];
  const note = NOTES[lang][slug];
  if (!files || !note) return null;

  const versions = Object.keys(files).sort(compareVersionsDesc);
  if (versions.length === 0) return null;

  const variants = versions.map((version) => ({ version, code: files[version] }));
  return { note, variants };
}

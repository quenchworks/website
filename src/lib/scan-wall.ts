// The scan history as the wall on the home page reads it: one image per column, one night per row.
import history from '../data/security-history.json';
import { listedImages } from '../data/images';
import type { Point } from './fix-episodes';

const DAY = 86400000;
const start = Date.parse(`${history.from}T00:00:00Z`);
const night = (d: string) => Math.round((Date.parse(`${d}T00:00:00Z`) - start) / DAY);
const all = history.images as unknown as Record<string, Point[]>;

export const nights = night(history.to) + 1;
export const series = Object.fromEntries(listedImages.flatMap((i) => (all[i.slug]?.length ? [[i.slug, all[i.slug]]] : []))) as Record<string, Point[]>;

/** [slug, name, night, fixable, night, fixable, …], oldest image first, then by category so shared packages sit together. */
export type WallImage = [slug: string, name: string, ...runs: number[]];
export const wall: WallImage[] = listedImages
  .filter((i) => series[i.slug])
  .sort((a, b) => night(series[a.slug][0][0]) - night(series[b.slug][0][0]) || a.category.localeCompare(b.category) || a.slug.localeCompare(b.slug))
  .map((i) => [i.slug, i.name, ...series[i.slug].flatMap(([d, f]) => [night(d), f])]);

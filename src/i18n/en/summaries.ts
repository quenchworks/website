// English catalog text: image and chart summaries, chart descriptions and roadmap notes.
// Built from the data files so it never drifts from them; ar/es translate these keys.
import images from '../../data/images.json';
import charts from '../../data/charts.json';
import roadmap from '../../data/roadmap.json';

const by = <T>(list: T[], key: (e: T) => string, val: (e: T) => string | undefined) =>
  Object.fromEntries(list.map((e) => [key(e), val(e) ?? '']));

export default {
  images: by(images, (e) => e.slug, (e) => e.summary),
  charts: by(charts, (e) => e.slug, (e) => e.summary),
  chartsDescription: by(charts, (e) => e.slug, (e) => (e as { description?: string }).description),
  roadmap: by(roadmap, (e) => e.name, (e) => e.note),
};

// Display names for the catalog categories. English shows the data key itself; ar/es translate it.
import images from '../../data/images.json';
import charts from '../../data/charts.json';
import roadmap from '../../data/roadmap.json';

const names = [...images, ...charts, ...roadmap].map((e) => e.category);
export default Object.fromEntries(names.map((n) => [n, n])) as Record<string, string>;

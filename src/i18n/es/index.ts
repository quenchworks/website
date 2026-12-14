// Spanish UI strings, one file per area of the site. Keys are namespaced ('nav.', 'chart.', ...).
import catalog from './catalog';
import chart from './chart';
import chrome from './chrome';
import details from './details';
import docs from './docs';
import home from './home';
import runtime from './runtime';
import search from './search';
import stacks from './stacks';
import vex from './vex';

export default { ...catalog, ...chart, ...chrome, ...details, ...docs, ...home, ...runtime, ...search, ...stacks, ...vex };

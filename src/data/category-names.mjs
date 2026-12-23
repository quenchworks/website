// Category names that catalog.yaml spells two ways: the small one joins the big one, so one filter finds everything.
// Used by scripts/sync-catalog.mjs for the data and by astro.config.mjs to keep the old category URLs alive.
export const SAME_CATEGORY = {
  Coordination: 'Coordination & mesh',
  CI: 'CI/CD & registry',
  Registry: 'CI/CD & registry',
  Database: 'Databases & engines',
  Vector: 'Search',
  'Search & vector': 'Search',
  'Gateways & proxies': 'Gateway',
  'Secrets & identity': 'Identity',
  'Workflow & data': 'Workflow',
  'Developer tools': 'Developer tools / IDE',
  'Base image': 'Runtime base',
};

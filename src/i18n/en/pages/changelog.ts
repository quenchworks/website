// Copy for the changelog page.
const copy = {
  changelog: 'changelog',
  enUs: 'en-US',
  metaTitle: 'Changelog · QuenchWorks',
  metaDescription: 'What shipped in the QuenchWorks catalog: new hardened images, signed charts, and supply-chain changes, newest first.',
  changelog2: 'Changelog',
  changelog3: 'Changelog',
  whatShippedInThe2: "What shipped in the catalog, newest first. New hardened images, signed charts, and changes\n        to how everything is built and verified. Follow along by RSS.",
  whatIsBeingBuilt: 'What is being built now, what is next and what is held, ticket by ticket:',
  theLiveProjectBoard: 'the live project board',
  show: 'Show',
  all: 'Everything',
  charts: 'Charts',
  images: 'Images',
  security: 'Security',
  website: 'Website',
  action: 'Action needed',
  count: ({ n }: { n: number }) => `${n} ${n === 1 ? 'entry' : 'entries'}`,
  ticket: 'Ticket #',
};

export type Copy = typeof copy;
export default copy;

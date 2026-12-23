// Copy for the changelog page.
import type { Copy } from '../../en/pages/changelog';

const copy: Copy = {
  changelog: 'changelogAr',
  enUs: 'ar',
  metaTitle: 'سجل التغييرات · QuenchWorks',
  metaDescription: 'ما طُرح في كتالوج QuenchWorks: صور مُحصّنة جديدة، ومخططات موقّعة، وتغييرات في سلسلة التوريد، الأحدث أولًا.',
  changelog2: 'سجل التغييرات',
  changelog3: 'سجل التغييرات',
  whatShippedInThe2: "ما طُرح في الكتالوج، الأحدث أولًا. صور مُحصّنة جديدة، ومخططات موقّعة، وتغييرات في\n        كيفية بناء كل شيء والتحقّق منه. تابع عبر RSS.",
  whatIsBeingBuilt: 'ما يُبنى الآن، وما يليه، وما هو معلّق، تذكرةً بتذكرة:',
  theLiveProjectBoard: 'لوحة المشروع المباشرة',
  show: 'اعرض',
  all: 'الكل',
  charts: 'المخططات',
  images: 'الصور',
  security: 'الأمان',
  website: 'الموقع',
  action: 'يتطلب إجراء',
  count: ({ n }: { n: number }) => `عدد المدخلات: ${n}`,
  ticket: 'التذكرة #',
};

export default copy;

// Copy for the projects page.
import type { Copy } from '../../en/pages/projects';

const copy: Copy = {
  metaTitle: 'المشاريع · QuenchWorks',
  metaDescription: 'أدوات مفتوحة المصدر يبنيها QuenchWorks وينشرها إلى جانب الكتالوج، لكل منها صورة موقّعة ومخطط Helm.',
  h1: 'المشاريع',
  lead: 'أدوات نكتبها بأنفسنا لمشكلات نواجهها أثناء تشغيل الكتالوج. تُنشر كل منها كما يُنشر الكتالوج: صورة موقّعة، ومخطط Helm، وشيفرتها المصدرية على GitHub.',
  open: 'اقرأ المزيد',
  source: 'الشيفرة المصدرية',
  chart: 'مخطط Helm',
  items: [
    {
      slug: 'unthrottle',
      name: 'unthrottle',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'يحدّد حاويات Kubernetes التي تبطئها حدود المعالج، ويعرضها لكل حمل عمل، ويطلق التنبيهات، ويزيل الحد حيث تختار ذلك.',
    },
  ],
};

export default copy;

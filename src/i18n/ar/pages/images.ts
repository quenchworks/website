// Copy for the images/index page.
import type { Copy } from '../../en/pages/images';

const copy: Copy = {
  pagedTitle: ({ page }: { page: number }) => `الصور · صفحة ${page} · QuenchWorks`,
  metaTitle: 'الصور · QuenchWorks',
  metaDescription: 'تصفّح صور الحاويات المُحصّنة من QuenchWorks، مبنية من المصدر على Wolfi، وموقّعة بـ cosign، ومثبّتة بالبصمة الرقمية، ومتعددة المعماريات.',
};

export default copy;

// Copy for the charts/index page.
import type { Copy } from '../../en/pages/charts';

const copy: Copy = {
  pagedTitle: ({ page }: { page: number }) => `المخططات · صفحة ${page} · QuenchWorks`,
  metaTitle: 'المخططات · QuenchWorks',
  metaDescription: 'تصفّح مخططات Helm المُحصّنة من QuenchWorks، مثبّتة بالبصمة الرقمية إلى صور تمرّ ببوابة الثغرات، وموقّعة بـ cosign، وناشر موثّق على ArtifactHub.',
};

export default copy;

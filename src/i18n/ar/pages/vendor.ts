// Copy for the per-vendor alternative pages.
import type { Copy } from '../../en/pages/vendor';

const copy: Copy = {
  metaTitle: ({ name }: { name: string }) => `QuenchWorks مقابل ${name} · بديل مجاني وموقّع`,
  metaDescription: ({ name }: { name: string }) => `كيف يقارَن QuenchWorks بـ ${name} عبر السعر والتحصين والتوقيع وSBOM ومنشأ SLSA ومخططات Helm: ميزة بميزة، محافظ وقابل للتحقّق.`,
};

export default copy;

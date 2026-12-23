// Copy for the per-category image and chart listings.
import type { Copy } from '../../en/pages/category';

const copy: Copy = {
  images: {
    metaTitle: ({ category }: { category: string }) => `صور ${category} · QuenchWorks`,
    metaDescription: ({ category }: { category: string }) => `صور حاويات مُحصّنة في فئة ${category}، موقّعة بـ cosign ومثبّتة بالبصمة الرقمية.`,
    heading: ({ category }: { category: string }) => `صور ${category}`,
    intro: ({ category }: { category: string }) => `صور حاويات مُحصّنة في فئة ${category}. مبنية على Wolfi من المصدر أو من الإصدار الرسمي للمشروع، وتمرّ ببوابة الثغرات عند البناء، وموقّعة بـ cosign، ومثبّتة بالبصمة الرقمية.`,
  },
  charts: {
    metaTitle: ({ category }: { category: string }) => `مخططات ${category} · QuenchWorks`,
    metaDescription: ({ category }: { category: string }) => `مخططات Helm مُحصّنة في فئة ${category}، موقّعة بـ cosign ومثبّتة بالبصمة الرقمية.`,
    heading: ({ category }: { category: string }) => `مخططات ${category}`,
    intro: ({ category }: { category: string }) => `مخططات Helm مُحصّنة في فئة ${category}. كل مخطط ينشر صورتنا المُحصّنة مثبّتة ببصمتها الموقّعة، مع إعدادات افتراضية جاهزة للإنتاج.`,
  },
};

export default copy;

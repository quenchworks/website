// Copy for the per-category image and chart listings.
import type { Copy } from '../../en/pages/category';

const copy: Copy = {
  images: {
    metaTitle: ({ category }: { category: string }) => `Imágenes de ${category} · QuenchWorks`,
    metaDescription: ({ category }: { category: string }) => `Imágenes de contenedor reforzadas en la categoría ${category}, firmadas con cosign y fijadas por digest.`,
    heading: ({ category }: { category: string }) => `Imágenes de ${category}`,
    intro: ({ category }: { category: string }) => `Imágenes de contenedor reforzadas en la categoría ${category.toLowerCase()}. Construidas en Wolfi desde el código fuente o desde la versión oficial del proyecto, con puerta de CVE al compilar, firmadas con cosign y fijadas por digest.`,
  },
  charts: {
    metaTitle: ({ category }: { category: string }) => `Charts de ${category} · QuenchWorks`,
    metaDescription: ({ category }: { category: string }) => `Charts de Helm reforzados en la categoría ${category}, firmados con cosign y fijados por digest.`,
    heading: ({ category }: { category: string }) => `Charts de ${category}`,
    intro: ({ category }: { category: string }) => `Charts de Helm reforzados en la categoría ${category.toLowerCase()}. Cada uno despliega nuestra imagen reforzada fijada por su digest firmado, con valores predeterminados de producción.`,
  },
};

export default copy;

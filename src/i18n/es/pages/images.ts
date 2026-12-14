// Copy for the images/index page.
import type { Copy } from '../../en/pages/images';

const copy: Copy = {
  pagedTitle: ({ page }: { page: number }) => `Imágenes · Página ${page} · QuenchWorks`,
  metaTitle: 'Imágenes · QuenchWorks',
  metaDescription: 'Explora las imágenes de contenedor reforzadas de QuenchWorks, compiladas desde el código fuente en Wolfi, firmadas con cosign, fijadas por digest, multiarquitectura.',
};

export default copy;

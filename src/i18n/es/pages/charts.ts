// Copy for the charts/index page.
import type { Copy } from '../../en/pages/charts';

const copy: Copy = {
  pagedTitle: ({ page }: { page: number }) => `Charts · Página ${page} · QuenchWorks`,
  metaTitle: 'Charts · QuenchWorks',
  metaDescription: 'Explora los charts de Helm reforzados de QuenchWorks, fijados por digest a imágenes con puerta de CVE, firmados con cosign, editor verificado en ArtifactHub.',
};

export default copy;

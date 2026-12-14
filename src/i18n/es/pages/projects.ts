// Copy for the projects page.
import type { Copy } from '../../en/pages/projects';

const copy: Copy = {
  metaTitle: 'Proyectos · QuenchWorks',
  metaDescription: 'Herramientas de código abierto que QuenchWorks construye y publica junto al catálogo, cada una con una imagen firmada y un chart de Helm.',
  h1: 'Proyectos',
  lead: 'Herramientas que escribimos nosotros, para problemas que encontramos al operar el catálogo. Cada una se publica como el catálogo: una imagen firmada, un chart de Helm y su código en GitHub.',
  open: 'Leer más',
  source: 'Código',
  chart: 'Chart de Helm',
  items: [
    {
      slug: 'unthrottle',
      name: 'unthrottle',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Encuentra los pods de Kubernetes que sus límites de CPU ralentizan, los reporta por carga de trabajo, lanza alertas y quita el límite donde lo permitas.',
    },
  ],
};

export default copy;

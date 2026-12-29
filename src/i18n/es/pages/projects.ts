// Copy for the projects page.
import type { Copy } from '../../en/pages/projects';

const copy: Copy = {
  metaTitle: 'Proyectos · QuenchWorks',
  metaDescription: 'Herramientas de código abierto que QuenchWorks construye y publica junto al catálogo, cada una con una imagen firmada y un chart de Helm.',
  h1: 'Proyectos',
  lead: 'Herramientas que escribimos nosotros, para problemas que encontramos al operar el catálogo. Cada una se publica como el catálogo: una imagen firmada, un chart de Helm y su código en GitHub.',
  open: 'Leer sobre {name}',
  source: 'Código',
  chart: 'Chart de Helm',
  image: 'Imagen de contenedor',
  items: [
    {
      slug: 'unthrottle',
      name: 'unthrottle',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Encuentra los pods de Kubernetes que sus límites de CPU ralentizan, los reporta por carga de trabajo, lanza alertas y quita el límite donde lo permitas.',
    },
    {
      slug: 'unoom',
      name: 'unoom',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Encuentra los pods de Kubernetes que sus límites de memoria matan por OOM, o están a punto de matar, los reporta por carga, alerta y sube el límite donde tú lo autorizas.',
    },
    {
      slug: 'unevict',
      name: 'unevict',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Encuentra los pods de Kubernetes que el kubelet desaloja por almacenamiento efímero, o está a punto de desalojar, nombra la comprobación que saltó, los reporta por carga y sube el límite donde tú lo autorizas.',
    },
    {
      slug: 'unprobe',
      name: 'unprobe',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Encuentra los contenedores de Kubernetes que su propia sonda de liveness reinicia, dice por qué falló la sonda, lo reporta por carga y le da más tiempo donde tú lo autorizas.',
    },
    {
      slug: 'undrain',
      name: 'undrain',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'Encuentra lo que impediría vaciar un nodo de Kubernetes, dice por qué en cada pod, lo reporta por PodDisruptionBudget y evita que los pods rotos retengan un nodo donde tú lo autorizas.',
    },
    {
      slug: 'qwdiff',
      name: 'qwdiff',
      meta: 'MIT · Go · Linux + macOS + Windows',
      summary: 'Compara dos imágenes de contenedor y muestra qué cambia una actualización: hallazgos corregidos e introducidos, paquetes, ejecutables, configuración de arranque y tamaño, con un código de salida para CI.',
      imageOnly: true,
    },
  ],
};

export default copy;

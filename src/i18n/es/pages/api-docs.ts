// Copy for components/ApiDocs.astro.
import type { Copy } from '../../en/pages/api-docs';

const copy: Copy = {
  metaTitle: 'API · QuenchWorks',
  metaDescription: 'La API JSON gratuita de QuenchWorks: imágenes reforzadas, charts firmados, la hoja de ruta y conteos de CVE en vivo como JSON paginado.',
  T: {
    title: 'API JSON',
    intro: 'Una API JSON gratuita y de solo lectura sobre el catálogo. Se prerenderiza como JSON estático (el conjunto es pequeño y el sitio es estático), así que es rápida, cacheable y no requiere clave. Ruta base /api/v1.',
    collections: 'Colecciones',
    collectionsDesc: 'Cada recurso devuelve su lista completa dentro de un pequeño envoltorio.',
    items: 'elementos',
    pagination: 'Paginación',
    paginationDesc: ({ PER_PAGE }: { PER_PAGE: string | number }) => `Las páginas se prerenderizan con ${PER_PAGE} elementos cada una, así que el número de página va en la ruta (no en un ?page). Cada página incluye meta + links.`,
    security: 'Seguridad',
    securityDesc: ({ cveTotal }: { cveTotal: string | number }) => `Conteos de CVE en vivo del escaneo Trivy de ArtifactHub sobre cada digest de imagen fijado en el chart, actualizados en cada despliegue. El resumen da el total del catálogo + un desglose por severidad; cada elemento de images/charts incluye además un objeto security propio (${cveTotal} CVE abiertos en el catálogo ahora mismo).`,
    securityPerImage: 'Para saber qué es realmente cada problema, consulta por imagen: los endpoints de detalle traen la lista de CVE deduplicada (id, gravedad, paquete, versión instalada y corregida, título, URL del aviso, objetivos afectados) de la última versión y de cada versión publicada. El resumen anterior se queda solo con los conteos y enlaza a ellos con un href.',
    badges: 'Insignias de estado',
    badgesDesc: 'Insignias endpoint de shields.io, para cualquier README. En vivo (shields las obtiene al renderizar; se actualizan en cada despliegue). El estilo, el logo y los colores van en la respuesta del endpoint, así que el aspecto for-the-badge de abajo se renderiza sin parámetros de consulta adicionales:',
    examples: 'Ejemplos',
    notes: 'Notas',
    tryIt: '¿Prefieres probarla en el navegador? Abre la referencia interactiva de la API y usa «Try it out».',
    tryItCta: 'Abrir la referencia de la API →',
    note1: 'Solo lectura, sin autenticación, CORS abierto, en caché durante una hora.',
    note2: 'Los campos de cada elemento coinciden con lo que muestran las páginas del catálogo (slug, nombre, categoría, nivel, licencia, versiones, …).',
    note3: 'No se ofrece filtrado en el servidor vía ?query: el hosting estático no lee cadenas de consulta. Filtra la colección en el cliente.',
  },
  resources: {
    images: {
      desc: 'Imágenes de contenedor endurecidas en el catálogo.',
    },
    charts: {
      desc: 'Helm charts firmados en el catálogo.',
    },
    index: {
      desc: 'Un índice compacto de cada imagen: identificador, nombre, versión más reciente, si la publica un chart, calificación y CVE corregibles. Un 4% aproximado de images.json.',
    },
    roadmap: {
      desc: 'Apps en cola, aún no construidas.',
    },
    updates: {
      desc: 'La última revisión diaria de versiones: cada app, de qué versión a cuál, y si se publicó, se retuvo o se omitió.',
    },
  },
  securityRoutes: {
    index: {
      desc: 'Índice de descubrimiento: cada imagen escaneada con su nota, totales y href de detalle.',
    },
    image: {
      desc: 'Una imagen con el detalle completo de CVE: la última versión y cada versión publicada.',
    },
    version: {
      desc: 'Una versión de una imagen, con su propia lista de CVE.',
    },
  },
};

export default copy;

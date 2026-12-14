// Copy for components/ApiReference.astro.
import type { Copy } from '../../en/pages/api-reference';

const copy: Copy = {
  metaTitle: "Referencia de la API · QuenchWorks",
  metaDescription: "Referencia OpenAPI interactiva de la API JSON gratuita de QuenchWorks: despliega cualquier endpoint y pruébalo con datos en vivo del mismo origen.",
  T: {
    eyebrow: 'API · REFERENCIA',
    title: 'Referencia de la API',
    intro: 'Una referencia interactiva de la API JSON de solo lectura, generada a partir de la especificación OpenAPI. Expande cualquier endpoint y usa «Try it out» para enviar una petición en vivo y leer la respuesta real, sin clave, sin autenticación, mismo origen.',
    docsLink: 'Documentación de la API',
    specLink: 'Especificación OpenAPI',
    noscript: 'El probador interactivo necesita JavaScript. La especificación OpenAPI está disponible directamente:',
  },
};

export default copy;

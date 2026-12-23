// Copy for the changelog page.
import type { Copy } from '../../en/pages/changelog';

const copy: Copy = {
  changelog: 'changelogEs',
  enUs: 'es-ES',
  metaTitle: 'Registro de cambios · QuenchWorks',
  metaDescription: 'Lo que se publicó en el catálogo de QuenchWorks: nuevas imágenes reforzadas, charts firmados y cambios en la cadena de suministro, lo más reciente primero.',
  changelog2: 'Registro de cambios',
  changelog3: 'Registro de cambios',
  whatShippedInThe2: "Lo que se publicó en el catálogo, lo más reciente primero. Nuevas imágenes reforzadas,\n        charts firmados y cambios en cómo se construye y verifica todo. Síguelo por RSS.",
  whatIsBeingBuilt: 'Lo que se construye ahora, lo que sigue y lo que está retenido, ticket por ticket:',
  theLiveProjectBoard: 'el tablero del proyecto en vivo',
  show: 'Mostrar',
  all: 'Todo',
  charts: 'Charts',
  images: 'Imágenes',
  security: 'Seguridad',
  website: 'Sitio web',
  action: 'Requiere acción',
  count: ({ n }: { n: number }) => `${n} ${n === 1 ? 'entrada' : 'entradas'}`,
  ticket: 'Ticket #',
};

export default copy;

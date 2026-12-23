// Copy for the docs/index page.
import type { Copy } from '../../en/pages/docs';

const copy: Copy = {
  n0FixableCves: 'Cero CVE corregibles',
  aHardTrivyGate: 'Una puerta de control estricta de Trivy; un CVE corregible hace fallar la compilación, así que nada sale sucio.',
  builtFromSource: 'Construido en Wolfi',
  compiledOnWolfiWith: 'Desde el código fuente o la versión oficial, con melange + apko. Sin Dockerfile, nada heredado.',
  nonrootReadOnly: 'Sin root, solo lectura',
  uid1001ReadOnly: 'Los charts se ejecutan sin root (casi todos con uid 1001), con el sistema de archivos raíz de solo lectura y sin capacidades.',
  multiArch: 'Multiarquitectura',
  linuxAmd64LinuxArm64: 'linux/amd64 + linux/arm64, un único índice firmado.',
  signed: 'Firmado',
  cosignKeylessTiedTo: 'cosign sin clave, vinculado al flujo de trabajo de compilación y registrado en Rekor.',
  pinnedByDigest: 'Fijado por digest',
  chartsReferenceImagesBy: 'Los charts referencian las imágenes por sha256, nunca por una etiqueta móvil.',
  docs: 'docsEs',
  metaTitle: 'Documentación · QuenchWorks',
  metaDescription: 'Cómo instalar, verificar, fijar, configurar y migrar a las imágenes y charts de QuenchWorks.',
  docs2: 'Documentación',
  shortPracticalGuidesFor: 'Guías breves y prácticas para usar el catálogo. Instala algo, comprueba que puedes confiar en ello, fíjalo y ajústalo.',
  guides: 'Guías',
  buildImages: 'Construir imágenes',
  reference: 'Referencia',
  lookingForASpecific: '¿Buscas un almacén de datos específico? Explora',
  allCharts: 'todos los charts',
  or: 'o',
  allImages: 'todas las imágenes',
};

export default copy;

// Copy for the how-it-works page.
import type { Copy } from '../../en/pages/how-it-works';

const copy: Copy = {
  follow: 'Sigue una imagen de principio a fin:',
  source: 'Código fuente',
  version: 'Versión',
  built: 'Compilada',
  size: 'Tamaño',
  lastScan: 'Último escaneo nocturno',
  chartVersion: 'Versión del chart',
  runsAs: 'Se ejecuta como',
  image: 'Imagen',
  chartRef: 'Chart',
  signedBy: 'Firmado con',
  digestOut: 'La compilación termina en un digest',
  digestPinned: 'El chart fija ese mismo digest',
  digestSigned: 'La firma cubre ese mismo digest',
  theImageFactory: 'La fábrica de imágenes',
  weCompileEachApplication: 'Construimos cada aplicación con melange, desde el código fuente o desde la versión oficial del proyecto, y luego apko ensambla una imagen pequeña sin root sobre Wolfi. No hay Dockerfiles ni nada heredado de otra distribución, así que la imagen solo lleva lo que la aplicación necesita. Una puerta de control de Trivy hace fallar la compilación ante cualquier CVE corregible, y una reconstrucción programada mantiene el resultado limpio con el tiempo.',
  cleanRoomCharts: 'Charts de sala limpia',
  eachHelmChartIs: 'Cada chart de Helm se escribe a partir de la documentación oficial de esa aplicación, nunca copiado de otro proveedor. Un chart de biblioteca compartido aporta las etiquetas, los contextos de seguridad reforzados y un resolutor que referencia las imágenes estrictamente por digest. Los charts se ejecutan sin root, sobre un sistema de archivos raíz de solo lectura y con todas las capacidades eliminadas.',
  signedDistribution: 'Distribución firmada',
  imagesAndChartsPublish: 'Las imágenes y los charts se publican en GHCR como artefactos OCI y se firman con cosign usando GitHub OIDC, de modo que no hay ninguna clave de larga duración. Cuando una imagen se reconstruye, un flujo de trabajo prepara el cambio que fija el chart al nuevo digest firmado, y el chart solo se publica después de pasar su prueba de instalación en un clúster kind. Todo está listado en ArtifactHub, y cualquiera puede verificar una firma desde su propia terminal.',
  metaTitle: 'Cómo funciona · QuenchWorks',
  metaDescription: 'El pipeline de QuenchWorks: compilado desde el código fuente en Wolfi, charts de sala limpia, firmado y distribuido como artefactos OCI.',
  howItWorks: 'Cómo funciona',
  fromSourceToA: 'Del código fuente a una instalación firmada',
  threeIndependentLayersEach: "Tres capas independientes, cada una con un único cometido. El contrato entre ellas es\n      sencillo: los charts referencian las imágenes solo por digest, nunca por una etiqueta móvil.",
  seeItInPractice: 'Míralo en práctica en la página de cualquier',
  chart: 'chart',
  pageOrReadThe: ', o lee el',
  securityModel: 'modelo de seguridad',
};

export default copy;

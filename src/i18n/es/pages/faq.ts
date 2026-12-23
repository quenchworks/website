// Copy for the faq page.
import type { Copy } from '../../en/pages/faq';

const copy: Copy = {
  isItReallyFree: '¿Es realmente gratuito?',
  yesTheImagesAnd: 'Sí. Las imágenes y los charts tienen licencia MIT y se publican en GitHub Container Registry bajo ghcr.io/quenchworks. No hay cuenta que crear, ni repositorio que añadir, ni nivel de pago. Descargas lo que necesitas y lo ejecutas.',
  howIsThisDifferent: '¿En qué se diferencia de Bitnami?',
  broadcomMovedBitnamiS: 'Broadcom trasladó las imágenes mantenidas de Bitnami a Bitnami Secure Images, una suscripción de pago, y las antiguas imágenes gratuitas a un registro Bitnami Legacy congelado que no recibe actualizaciones. QuenchWorks es una reconstrucción independiente: reforzada, con control de CVE en la compilación, firmada y fijada por digest, mantenida al día y gratuita. No está afiliado a Bitnami y no reutiliza sus charts.',
  howIsThisDifferent2: '¿En qué se diferencia de Chainguard?',
  chainguardOffersHardenedImages: 'Chainguard ofrece imágenes reforzadas. Un pequeño conjunto Starter es gratuito; el resto del catálogo y las versiones anteriores están tras una suscripción de pago. QuenchWorks publica sus imágenes y charts reforzados y actuales de forma gratuita. Ambos no están afiliados.',
  howDoITrust: '¿Cómo confío en lo que descargo y lo verifico?',
  everyImageIsBuilt: 'Cada imagen se construye en Wolfi, desde el código fuente o desde la versión oficial del proyecto, se firma con cosign sin clave a través de Sigstore y se fija por digest. Cada una lleva además una lista de materiales de software SPDX y una atestación de procedencia de compilación SLSA en el mismo digest, que puedes verificar tú mismo con la CLI de GitHub. La firma demuestra quién la construyó, la procedencia demuestra cómo, y el SBOM te dice qué hay dentro. Consulta la documentación de SBOM y procedencia y la página de seguridad para los comandos exactos.',
  whatAboutLicensing: '¿Y qué hay de las licencias?',
  theQuenchworksPackagingIs: 'El empaquetado de QuenchWorks es MIT. El software dentro de cada imagen conserva su propia licencia oficial, que se muestra en cada página del catálogo. Cuando una aplicación es de código disponible en lugar de limpia según OSI, el catálogo lo señala y apunta a una alternativa limpia. La documentación de licencias explica qué cuenta como limpio, qué cuenta como código disponible y las alternativas recomendadas.',
  isThereSupport: '¿Hay soporte?',
  supportIsCommunityAnd: 'El soporte es comunitario y de mejor esfuerzo a través de los repositorios de GitHub: abre una incidencia para un error, un CVE o una solicitud de una nueva aplicación. No hay contrato de soporte de pago. El catálogo en sí se mantiene activamente, y el registro de cambios documenta lo que se publica.',
  howOftenIsEverything: '¿Con qué frecuencia se reconstruye todo?',
  everyPublishedImageIs: 'Cada imagen publicada se vuelve a analizar cada noche. Una imagen con un hallazgo corregible entra en la cola de recompilación, hasta 15 por noche, y su chart se vuelve a fijar al nuevo digest en una versión posterior. Las imágenes en espera de una corrección upstream y las de fin de vida no se recompilan; el informe de seguridad las lista. Una corrección que antes exige cambiar nuestra receta tarda más; la página de la imagen muestra desde cuándo espera.',
  canIRunMy: '¿Puedo usar mi propia imagen, usuario o permisos con un chart de QuenchWorks?',
  yesEveryChartTakes: 'Sí, en la mayoría de los charts. Un chart con una imagen principal acepta image.registry e image.repository con image.digest para tu propia imagen, o image.tag con image.digest vacío. podSecurityContext.runAsUser, runAsGroup y fsGroup fijan el usuario y el grupo del pod sobre los valores endurecidos. serviceAccount.create, serviceAccount.name y, en los charts que llaman a la API de Kubernetes, rbac.create te dejan usar tu propia ServiceAccount y RBAC. Los valores por defecto siguen fijados por digest a la imagen de QuenchWorks. Tu imagen tiene que correr sin root sobre un sistema de archivos raíz de solo lectura, como la nuestra. Un stack, o un chart con varias imágenes, define cada imagen en su propia sección; la lista de ajustes de la página del chart muestra dónde.',
  metaTitle: 'Preguntas frecuentes · QuenchWorks',
  metaDescription: 'Preguntas comunes sobre QuenchWorks: si es gratuito, cómo se compara con Bitnami y Chainguard, cómo verificar lo que descargas, licencias, soporte y cadencia de reconstrucción.',
  faq: 'Preguntas frecuentes',
  questionsAnswered: 'Preguntas, respondidas',
  theThingsPeopleAsk: "Lo que más se pregunta sobre un catálogo gratuito y reforzado: cuánto cuesta, cómo se\n        compara y cómo puedes comprobarlo todo por ti mismo.",
  browseByCategory: 'Explorar por categoría',
  jumpStraightIntoA: 'Salta directamente a una porción del catálogo. Cada categoría es su propio conjunto rastreable y paginado.',
  imagesByCategory: 'Imágenes por categoría →',
  stillUnsureThe: '¿Aún tienes dudas? Las páginas de',
  sbomProvenance: 'SBOM y procedencia',
  and: 'y ',
  security: 'seguridad',
  pagesShowHowTo: 'muestran cómo verificar una descarga, y la documentación de',
  licensing: 'licencias',
  docCoversWhatIs: 'cubre qué es limpio y qué es de código disponible.',
};

export default copy;

// Homepage sections: hero, demo, features, adopters, support, call to action.
export default {
  'cta.browse': 'Explorar el catálogo',
  'cta.docs': 'Leer la documentación',
  'cta.github': 'Ver en GitHub',
  'hero.title':
    'Imágenes y charts reforzados para la infraestructura que ejecutas, con cada CVE abierto publicado.',
  'hero.subtitle':
    'apps entregadas de extremo a extremo como pequeñas imágenes de contenedor sin root y charts de Helm firmados. Compiladas desde el código fuente en Wolfi, ninguna compilación pasa con un CVE corregible, reanalizadas cada noche, firmadas con cosign, fijadas por digest y multiarquitectura. Libre e independiente.',
  'hero.cta.primary': 'Explorar los charts',
  'hero.cta.secondary': 'Ver en GitHub',
  'hero.statImages': 'imágenes endurecidas',
  'hero.statCharts': 'charts firmados',
  'hero.statCves': 'recuento de CVE en el informe de seguridad',
  'hero.statOpen': 'hallazgos abiertos',
  'hero.statFixable': 'corregibles',
  'hero.statDistinct': 'CVE distintos',
  'hero.statDistinctOne': 'CVE',
  'support.held': 'En espera',
  'support.eol': 'Fin de soporte',
  'support.heldNote': 'En espera: esta versión no se actualizará en la próxima publicación programada. Sus CVE se listan aquí pero no cuentan en los totales del catálogo.',
  'support.eolNote': 'Fin de soporte: esta imagen ya no tiene soporte y no se actualizará. Sus CVE se listan aquí pero no cuentan en los totales del catálogo.',
  'support.reason': 'Motivo, según la última medición',
  'hero.statRebuild': 'imágenes pendientes de reconstrucción',
  'hero.statRebuildOne': 'imagen pendiente de reconstrucción',
  'hero.statScanned': 'escaneo del',
  // --- Secciones de la página de inicio (Demo, Features, Catalog, Cta) ---
  // Traducciones iniciales para revisión.
  'demo.eyebrow': 'Míralo en acción',
  'demo.title': 'Descarga, verifica, despliega. Sin cuenta.',
  'demo.body':
    'Una terminal real, de extremo a extremo: ejecuta una imagen reforzada, comprueba su firma de cosign, instala el chart de Helm y observa cómo la carga de trabajo llega a Running.',
  'demo.alt':
    'Terminal: docker ejecuta una imagen de Python de QuenchWorks e imprime su versión, cosign verifica la firma de la imagen, helm instala el chart de Valkey, el pod llega a Running y Valkey responde PONG.',
  'features.eyebrow': 'Cómo funciona',
  'features.title': 'Reforzado desde el código fuente hasta la instalación.',
  'features.builtFromSource.title': 'Compilado desde el código fuente',
  'features.builtFromSource.body':
    'Compilamos cada aplicación desde el código fuente en Wolfi con melange, y luego apko ensambla una imagen pequeña sin root. Sin Dockerfiles y sin nada heredado de otra distribución.',
  'features.zeroCve.title': 'Un CVE corregible hace fallar la compilación',
  'features.zeroCve.body':
    'Una puerta de control de Trivy hace fallar la compilación ante cualquier CVE corregible. Cada imagen se reanaliza cada noche y se recompila cuando llega una corrección. Un CVE que espera una versión del upstream sigue abierto, y el informe de seguridad lo lista.',
  'features.signed.title': 'Firmado y certificado',
  'features.signed.body':
    'Cada imagen está firmada con cosign, con una atestación de procedencia de compilación SLSA y un SBOM SPDX adjuntos al mismo digest. Verifica los tres desde tu propia terminal.',
  'features.pinned.title': 'Fijado por digest',
  'features.pinned.body':
    'Los charts apuntan a las imágenes por digest sha256, nunca por una etiqueta móvil. Lo que instalas es exactamente lo que pasó la puerta de control.',
  'cta.title': 'Libre, independiente y tuyo para verificar.',
  'cta.body':
    'Sin muro de pago y sin dependencia forzosa. Descarga una imagen, comprueba tú mismo la firma y luego instala el chart. Nunca tienes que fiarte de nuestra palabra.',
  'cta.primary': 'Explorar los charts',
  'cta.request': 'Solicitar una aplicación',
  'adopters.title': 'Quién usa QuenchWorks',
  'adopters.body': 'Organizaciones que ejecutan imágenes o charts de QuenchWorks, mencionadas con su permiso.',
  'adopters.empty': '¿Ejecutas QuenchWorks en producción? Escríbenos y añadiremos tu organización aquí, con tu permiso.',
  'adopters.add': 'Añadir tu organización',
} as const;

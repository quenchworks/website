// Copy for the security page.
import type { Copy } from '../../en/pages/security';

const copy: Copy = {
  zeroFixableCvesAt: 'Cero CVE corregibles al compilar',
  everyImageGoesThrough: 'Cada imagen pasa por una puerta de control de Trivy que hace fallar la compilación ante cualquier vulnerabilidad corregible. Cada imagen publicada se reanaliza cada noche y se recompila cuando llega una corrección. Algunas correcciones esperan una versión del upstream o de Wolfi; esos CVE siguen abiertos hasta entonces, y el informe de seguridad los lista todos.',
  builtFromSourceOn: 'Compilado desde el código fuente en Wolfi',
  weCompileEachApplication: 'Compilamos cada aplicación desde el código fuente con melange, y luego apko ensambla una imagen pequeña sin root. No hay Dockerfiles ni nada heredado de otra distribución, así que la superficie de ataque es solo lo que la aplicación necesita.',
  signedKeyless: 'Firmado, sin clave',
  eachImageAndEach: 'Cada imagen y cada chart se firma con cosign usando GitHub OIDC (Sigstore). No hay ninguna clave de larga duración que pueda filtrarse. La firma vincula el artefacto al flujo de trabajo que lo construyó, y cualquiera puede comprobarlo.',
  pinnedByDigest: 'Fijado por digest',
  chartsReferenceImagesBy: 'Los charts referencian las imágenes por digest sha256, nunca por una etiqueta móvil. Lo que instalas es exactamente el artefacto que pasó la puerta de control y fue firmado, sin margen para que una etiqueta se desplace por debajo.',
  securityQuenchworks: 'Seguridad · QuenchWorks',
  howQuenchworksGatesImages: 'Cómo QuenchWorks controla las imágenes frente a CVE corregibles: compiladas desde el código fuente, firmadas con cosign, fijadas por digest, reanalizadas cada noche y con cada CVE abierto publicado.',
  security: 'Seguridad',
  trustYouCanVerify: 'Confianza que puedes verificar',
  quenchworksIsBuiltSo: 'QuenchWorks está construido para que nunca tengas que fiarte de nuestra palabra. Todo lo que sigue es reproducible y comprobable desde tu propia terminal.',
  verifyItYourself: 'Verifícalo tú mismo',
  swapInAnyImage: 'Sustituye el nombre de cualquier imagen o chart. Estos comandos son reales y no necesitan clave, solo cosign y la CLI de GitHub.',
  confirmAnImageWas: '# confirma que una imagen fue construida y firmada por nuestro CI (las imágenes no tienen :latest)',
  theSameWorksFor: '# lo mismo funciona para cualquier chart, por su etiqueta de versión',
  useThePlainRef: '# usa la referencia simple, cosign rechaza el prefijo oci:// aquí',
  verifyTheSpdxSbom: '# verifica la atestación SBOM SPDX y la procedencia de compilación SLSA en un solo paso',
  thisIsTheRight: '# esta es la herramienta correcta, no `cosign download sbom`',
  resolveTheExactSha256: '# resuelve el digest sha256 exacto detrás de la etiqueta',
  chartsPinThisExact: '# los charts fijan este digest exacto, nunca una etiqueta, así lo que corre no puede desplazarse',
  theFixableCveGate: 'La puerta de CVE corregibles',
  aTrivyScanRuns: 'Un análisis de Trivy se ejecuta en cada compilación y la hace fallar de forma tajante ante cualquier vulnerabilidad corregible, de CRÍTICA a BAJA, con',
  soWeOnlyBlock: 'para bloquear solo lo que realmente podemos parchear. Los avisos nuevos siguen llegando después de una compilación, así que una imagen publicada puede tener CVE hasta su recompilación, o hasta que el upstream publique una corrección. Los recuentos en vivo, por imagen, están en el informe de seguridad y en',
  reportingAVulnerability: 'Reportar una vulnerabilidad',
  foundSomethingPleaseFollow: '¿Encontraste algo? Sigue el proceso de divulgación de nuestra política de seguridad.',
  securityPolicy: 'Política de seguridad',
  fixStats: ({ from, to, episodes, median, p90 }: { from: string; to: string; episodes: number; median: number; p90: number }) => `En los análisis nocturnos del ${from} al ${to}, los hallazgos corregibles de una imagen se resolvieron ${episodes} veces; la mediana entre el primer análisis que los detectó y el siguiente análisis limpio fue de ${median} ${median === 1 ? 'día' : 'días'}, y nueve de cada diez se resolvieron en ${p90} ${p90 === 1 ? 'día' : 'días'} o menos. Los hallazgos que siguen abiertos en el último análisis no se cuentan aquí; están en el informe.`,
};

export default copy;

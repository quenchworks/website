// Copy for data/compare.ts.
import type { Copy } from '../../en/pages/compare';

const copy: Copy = {
  verdictLabel: {
    Free: 'Gratis',
    Paid: 'De pago',
    Freemium: 'Freemium',
    Varies: 'Varía',
    Yes: 'Sí',
    No: 'No',
    Partial: 'Parcial',
    'n/a': 'n/d',
  },
  rows: {
    i0: {
      label: 'Precio / nivel gratuito',
      cells: {
        i1: {
          n: 'Bitnami Secure Images es comercial; quedan un conjunto comunitario reforzado solo con la última versión y un registro heredado congelado',
        },
        i2: {
          n: 'Un pequeño conjunto de imágenes Starter es gratis; el catálogo completo es una suscripción de pago',
        },
        i3: {
          n: 'Docker Hardened Images se abrió como software libre Apache-2.0 en diciembre de 2025',
        },
        i4: {
          n: 'Plataforma comercial; no se publica precio público para el acceso a imágenes',
        },
        i5: {
          n: 'Comercial; existe un programa gratuito de código abierto para proyectos elegibles',
        },
      },
    },
    i1: {
      label: 'Construido en Wolfi',
      cells: {
        i1: {
          n: 'Basado en Photon OS (Debian para imágenes heredadas), no Wolfi',
        },
        i2: {
          n: 'Basado en Wolfi',
        },
        i3: {
          n: 'Construido sobre Debian y Alpine',
        },
        i4: {
          n: 'Imágenes oficiales curadas/optimizadas, no una recompilación en Wolfi',
        },
        i5: {
          n: 'Compilación propietaria desde el código fuente, no Wolfi',
        },
      },
    },
    i2: {
      label: 'Objetivo de cero CVE y cadencia de reanálisis',
      cells: {
        i0: {
          n: 'Un CVE corregible hace fallar la compilación; reanálisis cada noche y recompilación de las imágenes con corrección disponible',
        },
        i1: {
          n: 'Objetivo de casi cero CVE; la cadencia no se especifica públicamente aquí',
        },
        i2: {
          n: 'Objetivo de casi cero CVE con reconstrucciones frecuentes',
        },
        i3: {
          n: 'Objetivo de casi cero CVE; los niveles de pago añaden un SLA de remediación',
        },
        i4: {
          n: 'Objetivo de casi cero CVE mediante endurecimiento continuo',
        },
        i5: {
          n: 'Objetivo de casi cero CVE; los niveles de pago añaden un SLA de remediación',
        },
      },
    },
    i3: {
      label: 'Firmado (cosign sin clave)',
      cells: {
        i1: {
          n: 'Imágenes firmadas',
        },
        i4: {
          n: 'Firma criptográfica',
        },
        i5: {
          n: 'Firmas cosign',
        },
      },
    },
    i4: {
      label: 'SBOM (SPDX o CycloneDX)',
      cells: {
        i0: {
          n: 'SPDX',
        },
        i3: {
          n: 'SPDX y CycloneDX',
        },
      },
    },
    i5: {
      label: 'Procedencia de compilación SLSA',
      cells: {
        i0: {
          n: 'Atestaciones de GitHub, SLSA Build Level 2',
        },
        i1: {
          n: 'Las atestaciones varían según la oferta',
        },
        i2: {
          n: 'SLSA Build Level 3 (evaluado por un tercero)',
        },
        i3: {
          n: 'SLSA Build Level 3',
        },
        i4: {
          n: 'SLSA Level 3 (según el proveedor)',
        },
        i5: {
          n: 'Alineado con SLSA Level 3 (según el proveedor)',
        },
      },
    },
    i6: {
      label: 'Multiarquitectura (amd64 + arm64)',
      cells: {
        i4: {
          n: 'No confirmado en todo el catálogo',
        },
        i5: {
          n: 'No confirmado desde una fuente primaria',
        },
      },
    },
    i7: {
      label: 'Charts de Helm incluidos',
      cells: {
        i1: {
          n: 'Tras el catálogo de pago',
        },
        i2: {
          n: 'Enfocado en imágenes',
        },
        i4: {
          n: 'Imágenes compatibles con charts; se integra con charts existentes',
        },
        i5: {
          n: 'Charts de Helm ofrecidos',
        },
      },
    },
    i8: {
      label: 'Los charts fijan las imágenes por digest',
      cells: {
        i1: {
          n: 'No confirmado aquí',
        },
        i3: {
          n: 'No confirmado aquí',
        },
        i4: {
          n: 'Sin charts propios',
        },
        i5: {
          n: 'No confirmado aquí',
        },
      },
    },
    i9: {
      label: 'Transparencia de licencias, alternativas limpias señaladas',
      cells: {
        i0: {
          n: 'Las apps de código disponible se etiquetan, con una alternativa limpia según OSI nombrada',
        },
      },
    },
    i10: {
      label: 'Abierto y gratuito para verificar',
      cells: {
        i0: {
          n: 'Imágenes, charts y flujos de compilación públicos',
        },
        i1: {
          n: 'Catálogo completo restringido tras una suscripción',
        },
        i2: {
          n: 'Catálogo completo restringido tras una suscripción',
        },
        i3: {
          n: 'Catálogo gratuito de código abierto con atestaciones públicas',
        },
        i4: {
          n: 'Plataforma comercial; no es un catálogo totalmente abierto',
        },
        i5: {
          n: 'Comercial; programa de código abierto para proyectos elegibles',
        },
      },
    },
  },
  differentiators: {
    i0: {
      label: 'Gratis, sin cuenta',
      body: 'Descarga imágenes y despliega charts sin suscripción, sin inicio de sesión y sin registro que añadir.',
    },
    i1: {
      label: 'Totalmente público, verificable',
      body: 'Las imágenes, los charts y la prueba (SBOM y procedencia SLSA) son públicos para que cualquiera los compruebe.',
    },
    i2: {
      label: 'Charts fijados por digest',
      body: 'Los charts de Helm firmados referencian su imagen por sha256, nunca por una etiqueta móvil.',
    },
    i3: {
      label: 'Honestidad en las licencias',
      body: 'Las apps de código disponible se etiquetan como tales, cada una con una alternativa limpia según OSI nombrada.',
    },
  },
  vendorMeta: {
    QuenchWorks: {
      blurb: 'Catálogo reforzado independiente y totalmente público. Imágenes construidas en Wolfi y charts de Helm firmados fijados por digest, sin necesidad de cuenta.',
    },
    Bitnami: {
      blurb: 'El Bitnami Secure Images comercial de Broadcom. El catálogo comunitario gratuito se retiró, dejando atrás un registro heredado congelado.',
    },
    Chainguard: {
      blurb: 'Imágenes mínimas premium basadas en Wolfi. Un pequeño conjunto Starter es gratis; el catálogo completo es una suscripción de pago.',
    },
    Docker: {
      blurb: 'Docker Hardened Images, abierto como un catálogo gratuito de código abierto Apache-2.0 a finales de 2025. Construido sobre Debian y Alpine.',
    },
    RapidFort: {
      blurb: 'Imágenes curadas y optimizadas que recortan la superficie de ataque de los contenedores oficiales. Plataforma comercial.',
    },
    Minimus: {
      blurb: 'Imágenes mínimas propietarias desde el código fuente. Comercial, con un programa gratuito para proyectos de código abierto elegibles.',
    },
  },
  vendorIntro: {
    bitnami: {
      headline: 'Un reemplazo gratuito y firmado para Bitnami',
      body: 'Broadcom trasladó el catálogo gratuito de imágenes seguras de Bitnami a un modelo de pago en 2025, dejando a los equipos que construyeron sobre imágenes y charts bitnami/* buscando un reemplazo reforzado y mantenido. QuenchWorks es ese reemplazo: un catálogo gratuito, con licencia MIT y de sala limpia, de imágenes de contenedor que pasan una puerta de cero CVE corregibles, más charts de Helm firmados. Se construye de forma independiente desde el código fuente en Wolfi. No es un fork ni una copia de los charts de Bitnami, y cada afirmación es tuya para verificar.',
    },
    chainguard: {
      headline: 'Una alternativa totalmente gratuita a Chainguard',
      body: 'Chainguard ofrece excelentes imágenes mínimas basadas en Wolfi, pero el catálogo completo está tras una suscripción de pago y un pequeño conjunto Starter gratuito. QuenchWorks también está construido en Wolfi, con una puerta que rechaza cualquier compilación con un CVE corregible. Todo el catálogo, imágenes y charts de Helm firmados fijados por digest, es gratuito, público y no necesita cuenta.',
    },
    docker: {
      headline: 'QuenchWorks frente a Docker Hardened Images',
      body: 'Docker Hardened Images se abrió como un catálogo gratuito Apache-2.0 a finales de 2025, construido sobre Debian y Alpine. QuenchWorks parte de una base distinta, cada app compilada desde el código fuente en Wolfi, y ofrece charts de Helm firmados propios que fijan su imagen por digest, así que la comparación trata más del enfoque que del precio.',
    },
    rapidfort: {
      headline: 'Una alternativa desde el código fuente a RapidFort',
      body: 'RapidFort cura y optimiza imágenes oficiales para recortar la superficie de ataque, como plataforma comercial. QuenchWorks, en cambio, compila cada app desde el código fuente en Wolfi hasta una puerta de cero CVE y ofrece charts de Helm firmados fijados por digest: gratuito, público y totalmente verificable.',
    },
    minimus: {
      headline: 'Una alternativa gratuita y abierta a Minimus',
      body: 'Minimus ofrece imágenes mínimas propietarias desde el código fuente como producto comercial, con un programa gratuito para proyectos de código abierto elegibles. QuenchWorks también es desde el código fuente y mínimo, pero gratuito para todos, totalmente público y entregado con charts de Helm firmados fijados por digest.',
    },
  },
  ui: {
    eyebrow: 'Alternativas',
    hubTitle: '¿Cambias desde otro proveedor?',
    hubIntro: 'Sea cual sea el catálogo de imágenes reforzadas que uses hoy, QuenchWorks te da una alternativa gratuita, totalmente pública y sin cuenta: imágenes compiladas desde el código fuente en Wolfi hasta una puerta de cero CVE, y charts de Helm firmados fijados por digest. Elige tu proveedor actual abajo para ver cómo se comparan los dos, característica a característica.',
    leads: 'En qué destaca QuenchWorks',
    holdsUp: 'En qué se mantiene {vendor}',
    fullComparison: 'Comparación completa',
    browseCharts: 'Explorar charts',
    migrate: 'Migrar',
    featureByFeature: 'QuenchWorks frente a {vendor}, característica a característica',
    conservative: 'Conservador a propósito: donde no se pudo confirmar un dato sobre {vendor} desde una fuente primaria, se marca "Varía" o "Parcial" en lugar de adivinar. Verifica cada afirmación frente a las propias fuentes públicas de {vendor} antes de depender de ella.',
    ctaTitle: 'Gratis, firmado y tuyo para verificar.',
    ctaBody: 'Explora el catálogo o lee el código. Sin cuenta, sin registro que añadir.',
    migrationGuide: 'Guía de migración',
    closelyMatched: 'Muy parejos en todos los aspectos.',
    noParity: 'Sin paridad clara que señalar aquí.',
    hubCtaTitle: '¿Quieres todos los proveedores lado a lado?',
    hubCtaBody: 'La tabla de comparación completa pone a QuenchWorks junto a cada proveedor, característica a característica.',
    browseAll: 'Explorar todo',
    fullTable: 'Tabla completa',
  },
  groupTitles: {
    i0: 'Acceso y costo',
    i1: 'Compilación y endurecimiento',
    i2: 'Cadena de suministro',
    i3: 'Charts y licencias',
  },
  shortfallsHeading: 'Dónde se queda corto QuenchWorks',
  shortfalls: {
    i0: {
      label: 'Sin soporte de pago ni SLA',
      body: 'No hay contrato de soporte ni plazo de corrección. Varios proveedores de pago venden ambos.',
    },
    i1: {
      label: 'Algunas imágenes esperan al upstream',
      body: 'Cuando una corrección necesita una versión del upstream o de Wolfi, la imagen se marca como En espera y sus CVE siguen abiertos hasta esa versión. El informe de seguridad los lista uno a uno.',
    },
    i2: {
      label: 'Fin de vida significa sin más compilaciones',
      body: 'Cuando un proyecto upstream se detiene, su imagen pasa a la pestaña Fin de vida y no se vuelve a compilar. Las etiquetas publicadas siguen disponibles.',
    },
    i3: {
      label: 'Los charts se prueban en kind',
      body: 'Cada chart pasa una prueba de instalación en un clúster kind en CI. Las nubes gestionadas no están en la matriz de pruebas.',
    },
  },
  liveCopy: {
    images: '{n} imágenes',
    charts: '{n} charts firmados',
    fixable: '{n} hallazgos corregibles abiertos en imágenes con soporte',
    scanned: 'escaneado el {n}',
    report: 'Informe de seguridad',
  },
  migrateSteps: {
    i0: {
      title: 'Cambia la referencia',
      body: 'Busca la misma app en la página de imágenes y apunta tu manifiesto, Dockerfile o values a ghcr.io/quenchworks/images/<app>, fijada por el digest que se muestra allí.',
    },
    i1: {
      title: 'Ajusta el usuario',
      body: 'La mayoría de las imágenes de QuenchWorks se ejecutan con el uid 1001; la página de la imagen muestra el exacto. Comprueba el tuyo con docker inspect -f "{{.Config.User}}" <imagen-anterior>. Si difiere, entrega los volúmenes existentes a 1001: fsGroup: 1001 en el pod, o un chown único del volumen.',
    },
    i2: {
      title: 'Revisa el entrypoint',
      body: 'Compara docker inspect -f "{{json .Config.Entrypoint}} {{json .Config.Cmd}}" de ambas imágenes. La mayoría de las imágenes de QuenchWorks no tienen shell, así que un comando que envuelve la app en sh -c debe llamar al binario directamente.',
    },
    i3: {
      title: 'Verifica y despliega',
      body: 'Ejecuta cosign verify sobre la nueva imagen (el comando está en cada página de imagen) y despliega con el mismo nombre de release y el mismo volumen, para que los datos se queden donde están.',
    },
    i4: {
      title: 'Prefiere el chart',
      body: '¿Usas manifiestos escritos a mano? La mayoría de las apps tiene un chart firmado en oci://ghcr.io/quenchworks/charts/<app> con la imagen fijada, sondas, una NetworkPolicy y contraseñas generadas. Instálalo con --wait sobre tu volumen existente.',
    },
  },
  vendorMigration: {
    bitnami: {
      notes: {
        i0: 'Bitnami publica charts además de imágenes, así que los values también cambian: las bases de datos guardan el almacenamiento en primary.persistence como Bitnami y la mayoría de los demás charts en un bloque persistence plano, la imagen se fija por digest y desaparecen los ajustes global y los init containers de permisos. La guía completa cubre values, bases de datos incluidas y el traslado de datos con estado.',
      },
    },
    chainguard: {
      notes: {
        i0: 'Si usas las etiquetas gratuitas :latest, pasa a una etiqueta de versión con su digest: QuenchWorks publica una etiqueta por cada línea de versión soportada, así que actualizar es una decisión tuya y no un pull que cambia solo.',
        i1: 'Aquí el paso 2 es el que más importa: compara el uid de tu imagen actual con 1001 antes de usar un volumen existente.',
      },
    },
    docker: {
      notes: {
        i0: 'Las imágenes de QuenchWorks se descargan de GHCR sin autenticación. Si tu clúster guarda un login o pull secret solo para las imágenes reforzadas, puedes quitarlo tras el cambio.',
        i1: 'Si usas una variante -dev por su shell, comprueba si aún la necesitas: las imágenes de QuenchWorks que requieren shell incluyen busybox y el resto se construye sin él.',
      },
    },
    rapidfort: {
      notes: {
        i0: 'Una copia reforzada de una imagen upstream conserva su estructura de archivos y sus variables de entorno. Las imágenes de QuenchWorks se construyen desde el código con su propia estructura, así que revisa la página de la imagen o el README del chart para rutas y variables antes de cambiar.',
      },
    },
    minimus: {
      notes: {
        i0: 'Imágenes mínimas en ambos lados: cuando el usuario (paso 2) y el entrypoint (paso 3) coinciden, el cambio es solo de referencia.',
      },
    },
  },
  migrateUi: {
    title: 'Migrar desde {vendor}',
    before: 'Antes',
    after: 'Después',
    differs: 'Qué cambia con {vendor}',
    guide: 'Guía completa de migración desde {vendor}',
    help: '¿Atascado en un paso? Abre un issue y llegará al tablero del proyecto.',
  },
};

export default copy;

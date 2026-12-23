// Copy for the compare page.
import type { Copy } from '../../en/pages/compare-page';

const copy: Copy = {
  metaTitle: 'QuenchWorks frente a los proveedores de imágenes reforzadas · Comparación',
  metaDescription: 'Una comparación factual y conservadora de QuenchWorks frente a Bitnami, Chainguard, Docker Hardened Images, RapidFort y Minimus en precio, endurecimiento, firma, SBOMs, procedencia y charts de Helm.',
  compare: 'Comparar',
  quenchworksVsTheHardened2: 'QuenchWorks frente a los proveedores de imágenes reforzadas',
  hardenedLowCveContainer: "Las imágenes de contenedor reforzadas y de bajo CVE son ya un campo concurrido: Bitnami\n        (Broadcom), Chainguard, Docker Hardened Images, RapidFort y Minimus ofrecen todas imágenes\n        firmadas y mínimas con SBOMs y procedencia. Las diferencias están en el acceso y el enfoque.\n        Bitnami trasladó su catálogo a una oferta comercial y congeló un registro heredado; Chainguard\n        da un pequeño conjunto gratuito y restringe el resto tras una suscripción; Docker abrió sus\n        Hardened Images como software libre Apache-2.0 a finales de 2025; RapidFort y Minimus son\n        plataformas comerciales.",
  quenchworksIsFreeWolfi: "QuenchWorks es gratuito, construido en Wolfi y totalmente público:\n        imágenes, charts firmados fijados por digest y flujos de compilación que cualquiera puede leer.\n        La tabla de abajo es conservadora a propósito. Donde no pudimos confirmar un dato de un\n        competidor desde una fuente primaria, lo marcamos \"Varía\" o \"Parcial\" en lugar de adivinar.\n        Verifica cada afirmación tú mismo.",
  whereQuenchworksIsDifferent: 'En qué se diferencia QuenchWorks',
  theProvidersAtA: 'Los proveedores de un vistazo',
  compareWith: 'Comparar con',
  featureByFeature: 'Característica a característica',
  capability: 'Capacidad',
  bitnamiChainguardDockerRapidfort: "Bitnami, Chainguard, Docker, RapidFort y Minimus representan todos una ingeniería seria, y esta\n      página no es un desprecio a ninguno de ellos. Varios de ellos ofrecen también excelentes opciones\n      gratuitas. QuenchWorks existe para mantener abierto un camino totalmente gratuito, totalmente\n      público y sin cuenta, con todo a la vista: imágenes, charts y flujos de compilación.\n      Verifica cualquier afirmación de aquí frente a las propias fuentes públicas de cada proveedor antes\n      de depender de ella.",
  twoRelatedProjectsSit: "Dos proyectos relacionados quedan ligeramente fuera de esta tabla: Google Distroless ofrece imágenes\n      base mínimas de entornos de ejecución de lenguajes (sin catálogo de aplicaciones ni charts de Helm),\n      y Red Hat UBI proporciona imágenes base empresariales redistribuibles (una capa base más que imágenes\n      de aplicación listas para ejecutar). Ambos vale la pena conocerlos, pero resuelven un problema distinto\n      al de un catálogo de aplicaciones reforzado.",
  quenchworksIsIndependentAnd: "QuenchWorks es independiente y no está afiliado, respaldado ni patrocinado por Bitnami, Broadcom,\n      Chainguard, Docker, RapidFort, Minimus, Google o Red Hat. Todos los nombres de productos y marcas\n      comerciales son propiedad de sus respectivos dueños.",
  freeHardenedAndYours: 'Gratis, reforzado y tuyo para verificar.',
  browseTheCatalogOr: 'Explora el catálogo o lee el código. Sin cuenta, sin registro que añadir.',
  browseCharts: 'Explorar charts',
  browseImages: 'Explorar imágenes',
};

export default copy;

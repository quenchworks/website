// Texto de la página del proyecto qwdiff.
import type { Copy } from '../../en/pages/qwdiff';

const copy: Copy = {
  metaTitle: 'qwdiff · QuenchWorks',
  metaDescription: 'qwdiff compara dos imágenes de contenedor y muestra qué cambia una actualización: hallazgos corregidos e introducidos, paquetes, ejecutables, configuración de arranque y tamaño. Cualquier registro, Markdown o JSON, un código de salida para CI. Código abierto, de QuenchWorks.',
  h1: '¿Es segura esta actualización de imagen?',
  lead: 'qwdiff compara dos imágenes de contenedor y te dice qué cambia al pasar de una a otra. Funciona con cualquier imagen de cualquier registro del que puedas descargar, no solo con las de QuenchWorks.',
  cta: 'Ver en GitHub',
  image: 'Imagen de contenedor',
  changelog: 'Versiones',
  sub: 'MIT · Go · Linux, macOS y Windows · solo imagen, sin chart',
  termTitle: 'qwdiff, dos versiones de parche de nats',
  termNote: 'Salida real, cortada tras el resumen. El informe completo lista los seis paquetes que cambiaron.',
  hWhat: 'Qué informa',
  what: [
    { title: 'Hallazgos', body: 'CVE y GHSA corregidos e introducidos, con su severidad y la versión que corrige cada uno.' },
    { title: 'Paquetes', body: 'Paquetes del sistema y de lenguajes cuya versión cambió, y paquetes añadidos o eliminados.' },
    { title: 'Ejecutables', body: 'Binarios añadidos o eliminados, leídos del sistema de archivos aplanado, así que no cuentan los ficheros que borró una capa posterior.' },
    { title: 'Configuración de arranque', body: 'Usuario, entrypoint, comando, directorio de trabajo, entorno y puertos expuestos.' },
    { title: 'Tamaño', body: 'Tamaño de descarga de cada imagen y la diferencia.' },
  ],
  vendorLead: 'Pasar desde la imagen de otro proveedor muestra el panorama completo. De la imagen oficial <span class="font-mono">nats:2.10.0</span> a <span class="font-mono">nats:2.15.4</span> de QuenchWorks, qwdiff informa de 117 hallazgos corregidos y una configuración de arranque que cambió en 9 puntos: la imagen corre como uid 1001, el entrypoint pasó a <span class="font-mono">/usr/bin/nats-server</span> y los puertos ya no se declaran. Es lo que compruebas antes de cambiar una por otra.',
  hInstall: 'Instalar',
  installCli: 'binario: Go o un tarball de la versión, más Trivy',
  installDocker: 'contenedor: Trivy incluido',
  installCi: 'CI: bloquea una subida que añade hallazgos corregibles',
  exitCodes: 'Códigos de salida: 0 hecho, 1 error, 2 uso, 3 hallazgos corregibles nuevos (con <span class="font-mono">-fail-on-new</span>). Las credenciales del registro salen de tu configuración de Docker, igual que con <span class="font-mono">docker pull</span>.',
  hLimits: 'Límites',
  limits: [
    { name: 'Hallazgos', body: 'Tan buenos como la base de datos de Trivy y lo que Trivy puede ver. Una biblioteca enlazada estáticamente sin metadatos de versión le resulta invisible, y por tanto a qwdiff.' },
    { name: 'Plataforma', body: 'Una por ejecución. Vuelve a ejecutarlo con <span class="font-mono">-platform linux/arm64</span> para comparar la otra arquitectura.' },
    { name: 'Descarga', body: 'Las dos imágenes se descargan enteras, para una plataforma, en un tarball temporal que se borra al terminar.' },
  ],
};

export default copy;

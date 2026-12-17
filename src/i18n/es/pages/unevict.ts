// Texto de la página del proyecto unevict.
import type { Copy } from '../../en/pages/unevict';

const copy: Copy = {
  metaTitle: 'unevict · QuenchWorks',
  metaDescription: 'unevict encuentra los pods de Kubernetes que el kubelet desaloja por almacenamiento efímero, o está a punto de desalojar, nombra la comprobación que saltó, los agrupa por carga de trabajo y sube el límite donde lo permites. Código abierto, de QuenchWorks.',
  h1: 'Encuentra los pods que tus límites de disco desalojan',
  lead: 'Un pod con <code class="font-mono text-paper">limits.ephemeral-storage</code> o un <code class="font-mono text-paper">sizeLimit</code> de emptyDir se desaloja, sin periodo de gracia, en cuanto su capa de escritura, sus logs o sus volúmenes pasan el límite. unevict lee las cifras que el kubelet ya mide, nombra la comprobación que saltó, sugiere un límite que cabe y lo sube donde lo permites.',
  cta: 'Ver en GitHub',
  chart: 'Chart de Helm',
  changelog: 'Qué cambió en cada versión',
  sub: 'MIT · Go · un Deployment, sin agente en los nodos · amd64 y arm64',
  termTitle: 'kubectl, en la prueba e2e de kind',
  termNote: 'Salida de la prueba de extremo a extremo en kind: pods que el kubelet desalojó y uno dentro de sus límites.',
  hWhy: 'Por qué lo necesitas',
  why: [
    {
      title: 'Evicted no dice por qué',
      body: 'El pod termina en Failed con motivo Evicted y su controlador arranca otro. Si saltó el emptyDir, el total del pod o un contenedor, y qué lo llenó, está en un mensaje que la mayoría de los paneles nunca muestra.',
    },
    {
      title: 'El kubelet comprueba en un orden fijo',
      body: 'La comprobación del pod cuenta los volúmenes emptyDir y la del contenedor no, así que un pod con un contenedor y un volumen de caché suele saltar primero en la del pod. unevict informa de la comprobación que el kubelet usó de verdad.',
    },
    {
      title: 'La presión del nodo es otro problema',
      body: 'Un pod desalojado porque el nodo se quedó sin disco estaba dentro de sus límites. unevict los cuenta aparte y nunca sube un límite por ellos.',
    },
  ],
  hSteps: 'Cómo funciona',
  steps: [
    {
      title: 'Listar',
      body: 'Cada 30 segundos el operador lista los pods y registra cada uno que el kubelet desalojó por almacenamiento local, con la comprobación que nombra su mensaje.',
    },
    {
      title: 'Medir',
      body: 'Lee el <span class="font-mono">/stats/summary</span> de cada nodo a través del proxy de nodos del API server: por contenedor la capa de escritura y los logs, por pod cada volumen emptyDir. Sin DaemonSet, sin montajes del host, sin privilegios.',
    },
    {
      title: 'Informar',
      body: 'Los pods se agrupan en su Deployment, StatefulSet, DaemonSet o Job. Un <span class="font-mono">StorageReport</span> por carga de trabajo nombra la comprobación, separa el pico en capa de escritura, logs y volúmenes, y da un límite sugerido. Un Event registra cada desalojo nuevo.',
    },
    {
      title: 'Subir, cuando lo pides',
      body: 'Anota una carga de trabajo, o su Namespace, y unevict sube <span class="font-mono">limits.ephemeral-storage</span> o el <span class="font-mono">sizeLimit</span> del emptyDir por 1,5 o al pico más un 25%, con un tope de 20Gi. <span class="font-mono">restore=true</span> devuelve los valores iniciales. unevict nunca baja un valor ni quita un límite.',
    },
  ],
  hInstall: 'Instalar',
  installHelm: 'helm: instala, lee los informes, activa la subida',
  installOther: 'otras formas: Go, Docker, binarios de la versión',
  siblings: 'unevict es el hermano de disco de',
  siblingsAnd: 'para CPU y',
  siblingsEnd: 'para memoria.',
  hReq: 'Requisitos',
  req: [
    { name: 'Kubernetes', body: 'El resumen de estadísticas del kubelet a través del proxy de nodos del API server; el chart concede get sobre <span class="font-mono">nodes/proxy</span>, lectura de pods y eventos, y patch sobre cargas de trabajo solo con <span class="font-mono">operator.remediate</span> activo.' },
    { name: 'CPU', body: 'amd64 y arm64.' },
    { name: 'Límites', body: 'unevict sube límites, nunca los añade ni los quita: un pod sin límite de almacenamiento efímero ni sizeLimit solo se desaloja por presión del nodo. Los Pods sueltos y los Jobs solo se informan, porque el almacenamiento efímero no cambia en un pod en marcha.' },
  ],
};

export default copy;

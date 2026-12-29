import type { Copy } from '../../en/pages/undrain';

const copy: Copy = {
  metaTitle: 'undrain · QuenchWorks',
  metaDescription: 'undrain encuentra lo que impediría vaciar un nodo de Kubernetes, dice por qué en cada pod, lo reporta por PodDisruptionBudget y evita que los pods rotos retengan un nodo donde tú lo autorizas. De código abierto, por QuenchWorks.',
  h1: 'Descubre qué bloquea el vaciado de un nodo antes de empezar',
  lead: 'Una actualización puede esperar horas por un solo pod mientras <code class="font-mono text-paper">kubectl drain</code> repite la misma frase. Dice lo mismo de un presupuesto que espera a un pod y de uno que nunca podrá cumplirse. undrain los distingue, en todos los nodos, antes de que empiece la actualización.',
  cta: 'Ver en GitHub',
  chart: 'Chart de Helm',
  changelog: 'Qué cambió en cada versión',
  sub: 'MIT · Go · un Deployment, sin agente en los nodos · amd64 y arm64',
  termTitle: 'undrain check, de la prueba e2e en kind',
  termNote: 'De la prueba de extremo a extremo en kind, abreviado. La prueba pregunta también al API server por cada pod, y ambos deben coincidir.',
  hWhy: 'Por qué lo necesitas',
  why: [
    { title: 'Una frase, dos problemas', body: 'Un presupuesto retenido por un pod roto se libera cuando el pod se recupera. Uno que cubre un solo pod que debe quedarse no se libera nunca. Kubernetes responde a ambos con las mismas palabras.' },
    { title: 'El vaciado espera sin fin', body: 'kubectl drain lo intenta cada cinco segundos y por defecto no tiene límite de tiempo. Las actualizaciones gestionadas esperan y luego fallan o lo fuerzan.' },
    { title: 'Pods rotos retienen nodos sanos', body: 'Por defecto, un presupuesto protege también a los pods que no están listos. Si hay muy pocos listos, no se pueden retirar ni los rotos.' },
  ],
  hSteps: 'Cómo funciona',
  steps: [
    { title: 'Comprobar', body: '<span class="font-mono">undrain check</span> lista cada pod que no se podría desalojar ahora, con la causa. No hay nada que instalar y no desaloja nada. El código de salida 3 detiene tu script.' },
    { title: 'Juzgar', body: 'Sigue la API de desalojo: dos presupuestos, uno que nunca lo permite, o muy pocos pods listos. Los pods de DaemonSet y los estáticos quedan fuera, igual que en un vaciado.' },
    { title: 'Informar', body: 'El operador mantiene un <span class="font-mono">DrainReport</span> por presupuesto, con la causa, los nodos que retiene y qué ayudaría. Un despliegue que dura un momento no se reporta.' },
    { title: 'Arreglar, si lo pides', body: 'Anota un presupuesto, o su Namespace, y se podrán retirar los pods que no están listos. <span class="font-mono">restore=true</span> devuelve la política. <span class="font-mono">minAvailable</span> y <span class="font-mono">maxUnavailable</span> nunca se cambian.' },
  ],
  hInstall: 'Instalar',
  installHelm: 'helm: instalar, leer los informes, autorizar',
  installOther: 'otras formas: Go, Docker, binarios',
  siblings: 'undrain es el hermano de nodos de',
  siblingsAnd: 'para CPU,',
  siblingsMemory: 'para memoria,',
  siblingsDisk: 'para disco y',
  siblingsEnd: 'para sondas.',
  hReq: 'Requisitos',
  req: [
    { name: 'Kubernetes', body: 'Probado en 1.37. El chart concede lectura de pods, namespaces y presupuestos, y modificación de presupuestos solo con <span class="font-mono">operator.remediate</span> activo. No tiene permiso para desalojar.' },
    { name: 'CPU', body: 'amd64 y arm64.' },
    { name: 'Límites', body: 'No dice si los pods caben en otro nodo, e ignora las anotaciones que solo lee un autoscaler. La respuesta vale para este momento.' },
  ],
};

export default copy;

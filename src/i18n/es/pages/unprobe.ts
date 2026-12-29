import type { Copy } from '../../en/pages/unprobe';

const copy: Copy = {
  metaTitle: 'unprobe · QuenchWorks',
  metaDescription: 'unprobe encuentra los contenedores de Kubernetes que su propia sonda de liveness reinicia una y otra vez, dice por qué falló la sonda, lo reporta por carga de trabajo y le da más tiempo donde lo permites. Código abierto, de QuenchWorks.',
  h1: 'Encuentra los contenedores sanos que tus sondas reinician',
  lead: 'Una sonda de liveness demasiado estricta reinicia un contenedor que funciona. <code class="font-mono text-paper">kubectl get pod</code> solo muestra un bucle de caídas con código de salida 137. unprobe lee los eventos del kubelet, distingue una sonda que se quedó sin tiempo de una que tiene razón, y a la primera le da más tiempo donde lo permites.',
  cta: 'Ver en GitHub',
  chart: 'Chart de Helm',
  changelog: 'Qué cambió en cada versión',
  sub: 'MIT · Go · un Deployment, sin agente en los nodos · amd64 y arm64',
  termTitle: 'unprobe top, en la prueba e2e de kind',
  termNote: 'Salida de la prueba de extremo a extremo en kind: dos sondas que se quedaron sin tiempo y una que tiene razón.',
  hWhy: 'Por qué lo necesitas',
  why: [
    { title: 'Parece otra cosa', body: 'El código 137 con motivo Error parece una muerte por memoria o un fallo del programa. Solo los eventos del kubelet nombran la sonda, y el API server los borra al cabo de una hora.' },
    { title: 'Casi todos los arreglos son a ciegas', body: 'Se suben todos los números de la sonda, o se borra. unprobe nombra el valor que se agotó: cuánto puede tardar un arranque o cuánto puede tardar una comprobación.' },
    { title: 'Algunas sondas tienen razón', body: 'Una sonda que reinicia un contenedor roto hace su trabajo. Si la comprobación recibe un error, o el contenedor dejó de responder, unprobe lo dice y no toca la sonda.' },
  ],
  hSteps: 'Cómo funciona',
  steps: [
    { title: 'Listar', body: 'Cada 30 segundos el operador lista los pods y los eventos <span class="font-mono">Killing</span> y <span class="font-mono">Unhealthy</span> del kubelet. Sin DaemonSet, sin montajes del host y sin acceso al kubelet.' },
    { title: 'Juzgar', body: 'Una comprobación que se quedó sin tiempo es una respuesta lenta. Una conexión rechazada que mata en la primera oportunidad tras el arranque es un arranque lento. Todo lo demás cuenta como fallo.' },
    { title: 'Informar', body: 'Los pods se agrupan en su Deployment, StatefulSet, DaemonSet o Job. Un <span class="font-mono">ProbeReport</span> por carga reúne las muertes, la causa, el mensaje del kubelet y lo que ayudaría. Sigue ahí cuando los eventos ya no están.' },
    { title: 'Ampliar, si lo pides', body: 'Anota una carga, o su Namespace, y unprobe añade una <span class="font-mono">startupProbe</span> o sube <span class="font-mono">timeoutSeconds</span>, hasta un tope. <span class="font-mono">restore=true</span> devuelve los primeros valores. Nunca hace más estricta una sonda ni cambia una de readiness.' },
  ],
  hInstall: 'Instalar',
  installHelm: 'helm: instalar, leer los informes, autorizar',
  installOther: 'otras formas: Go, Docker, binarios de la versión',
  siblings: 'unprobe es el hermano de sondas de',
  siblingsAnd: 'para la CPU,',
  siblingsMemory: 'para la memoria y',
  siblingsEnd: 'para el disco.',
  hReq: 'Requisitos',
  req: [
    { name: 'Kubernetes', body: 'Probado en la 1.37. El chart da lectura de pods y eventos, y modificación de cargas solo cuando <span class="font-mono">operator.remediate</span> está activo.' },
    { name: 'CPU', body: 'amd64 y arm64.' },
    { name: 'Límites', body: 'El kubelet envía pocos eventos sobre un contenedor que se reinicia sin parar, así que el número de muertes es un mínimo. De los Pods sueltos y los Jobs solo se informa, porque una sonda no puede cambiar en un pod en marcha.' },
  ],
};

export default copy;

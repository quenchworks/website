// Copy for the unthrottle project page.
import type { Copy } from '../../en/pages/unthrottle';

const copy: Copy = {
  "metaTitle": "unthrottle · QuenchWorks",
  "metaDescription": "unthrottle encuentra los contenedores de Kubernetes frenados por su límite de CPU, los reporta por carga de trabajo, alerta y quita el límite donde lo autorizas. Código abierto, de QuenchWorks.",
  "h1": "Encuentra los pods que tus límites de CPU están frenando",
  "lead": "Un contenedor con <code class=\"font-mono text-paper\">limits.cpu</code> se pausa cada vez que gasta su parte de un periodo de 100 ms, aunque el nodo esté libre. La CPU media parece bien mientras las peticiones se atascan. unthrottle lee los contadores de estrangulamiento del kernel en cada nodo, nombra las cargas que sufren y quita el límite donde lo autorizas.",
  "cta": "Ver en GitHub",
  "chart": "Chart de Helm",
  "sub": "MIT · Go · nodos Linux con cgroup v2 · amd64 y arm64",
  "termTitle": "kubectl, en la prueba de publicación",
  "termNote": "Salida de la prueba de publicación del chart en kind: un Deployment que consume 4 núcleos con un límite de 200m.",
  "hSteps": "Cómo funciona",
  "steps": [
    {
      "title": "Medir",
      "body": "Un agente DaemonSet lee <span class=\"font-mono\">nr_throttled</span> y <span class=\"font-mono\">nr_periods</span> de cgroup v2 para cada contenedor, en solo lectura y sin privilegios, y además <span class=\"font-mono\">cpu.pressure</span> donde el kernel tiene PSI, que capta también esperas de CPU que no causó el límite."
    },
    {
      "title": "Juzgar",
      "body": "El operator mantiene una ventana de 10 minutos por Deployment, StatefulSet, DaemonSet o Job y marca el contenedor estrangulado en el 5% o más de los periodos en que quería ejecutarse. Dos o más réplicas del operator eligen un líder mediante un Lease."
    },
    {
      "title": "Informar",
      "body": "Un <span class=\"font-mono\">ThrottleReport</span> por carga, con la pausa que cada periodo estrangulado añade a una petición, más eventos <span class=\"font-mono\">CPUThrottled</span>, alertas y métricas."
    },
    {
      "title": "Arreglar, si lo pides",
      "body": "Anota una carga y unthrottle quita <span class=\"font-mono\">limits.cpu</span> de sus contenedores estrangulados, manteniendo o fijando <span class=\"font-mono\">requests.cpu</span>. El informe muestra el patch exacto antes de que actives nada, <span class=\"font-mono\">restore=true</span> devuelve el límite, y las cargas que gestiona un VPA o que ancla el CPU Manager conservan el suyo."
    }
  ],
  "hArch": "Arquitectura",
  "archAlt": "Un agente en cada nodo lee cpu.stat de cgroup v2; el operator escribe ThrottleReports y eventos, alerta a Alertmanager, envía OTLP y Prometheus lo recoge.",
  "scroll": "Desplaza de lado para ver el diagrama completo.",
  "hInstall": "Instalación",
  "installHelm": "helm: instalar, leer los informes, autorizar",
  "installOther": "otras formas: Go, Docker, binarios",
  "hTele": "Conectado a tu monitorización",
  "tele": [
    {
      "name": "Prometheus",
      "body": "Métricas de cada agente y del operator, con anotaciones de scrape, ServiceMonitor y PrometheusRule."
    },
    {
      "name": "Alertmanager",
      "body": "Una alerta CPULimitThrottling por contenedor estrangulado, resuelta cuando para."
    },
    {
      "name": "OpenTelemetry",
      "body": "Las mismas métricas por OTLP/HTTP hacia un colector."
    },
    {
      "name": "Grafana",
      "body": "Un ConfigMap de dashboard para el sidecar de Grafana: los contenedores más estrangulados, la pausa por periodo estrangulado y el uso frente al límite."
    },
    {
      "name": "Eventos de Kubernetes",
      "body": "CPUThrottled, CPULimitRemoved y CPULimitRestored sobre la propia carga."
    }
  ],
  "stacks": "También se incluye como parte opcional de los stacks",
  "stacksAnd": "y",
  "stacksEnd": ".",
  "hFast": "Rápido y ligero",
  "fastLead": "Los agentes vigilan los pods de su nodo en vez de consultar el API server, y el operator recoge todos los nodos en paralelo. El escaneo del nodo se reescribió para leer solo los árboles kubepods con llamadas al sistema directas.",
  "fastCols": [
    "Un escaneo de nodo",
    "Primera versión",
    "Ahora"
  ],
  "fastRows": [
    [
      "Tiempo",
      "13.9 ms",
      "2.47 ms"
    ],
    [
      "Memoria",
      "3.59 MB",
      "0.35 MB"
    ],
    [
      "Asignaciones",
      "13,766",
      "3,785"
    ]
  ],
  "fastNote": "Benchmark de Go: un nodo con 110 pods de 4 contenedores y 200 servicios del sistema. Un 82% más rápido, un 90% menos de memoria.",
  "hReq": "Requisitos",
  "req": [
    {
      "name": "Kubernetes",
      "body": "1.25 o posterior, containerd o CRI-O, cualquier driver de cgroup."
    },
    {
      "name": "Nodos",
      "body": "Linux con cgroup v2: Ubuntu 21.10+, Debian 11+, Fedora 31+, RHEL, Rocky y Alma 9+, Amazon Linux 2023, Bottlerocket, Flatcar, Talos, GKE COS, AKS Azure Linux."
    },
    {
      "name": "CPU",
      "body": "amd64 y arm64."
    },
    {
      "name": "Aún no",
      "body": "Los nodos con cgroup v1 (Amazon Linux 2, RHEL 8 sin <span class=\"font-mono\">systemd.unified_cgroup_hierarchy=1</span>) están en la hoja de ruta. Los nodos Windows no tienen cuota CFS que medir."
    }
  ]
};

export default copy;

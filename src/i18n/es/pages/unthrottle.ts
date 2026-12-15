// Copy for the unthrottle project page.
import type { Copy } from '../../en/pages/unthrottle';

const copy: Copy = {
  "metaTitle": "unthrottle · QuenchWorks",
  "metaDescription": "unthrottle encuentra los contenedores de Kubernetes frenados por su límite de CPU, los reporta por carga de trabajo, alerta y quita el límite donde lo autorizas. Código abierto, de QuenchWorks.",
  "h1": "Encuentra los pods que tus límites de CPU están frenando",
  "lead": "Un contenedor con <code class=\"font-mono text-paper\">limits.cpu</code> se pausa cada vez que gasta su parte de un periodo de 100 ms, aunque el nodo esté libre. La CPU media parece bien mientras las peticiones se atascan. unthrottle lee los contadores de estrangulamiento del kernel en cada nodo, nombra las cargas que sufren y quita el límite donde lo autorizas.",
  "cta": "Ver en GitHub",
  "changelog": "Qué cambió en cada versión",
  "chart": "Chart de Helm",
  "sub": "MIT · Go · nodos Linux con cgroup v2 o v1 · amd64 y arm64",
  "termTitle": "kubectl, en la prueba de publicación",
  "termNote": "Salida de la prueba de publicación del chart en kind: un Deployment que consume 4 núcleos con un límite de 200m.",
  "hWhy": "Por qué lo necesitas",
  "why": [
    {
      "title": "La CPU media lo esconde",
      "body": "CFS da a cada contenedor su límite como una cuota por periodo de 100 ms. Un contenedor que tiene un pico la gasta pronto y queda en pausa el resto del periodo, así que un pod que usa de media el 20% de su límite puede estar estrangulado en la mitad de sus periodos."
    },
    {
      "title": "Se nota como latencia",
      "body": "Un periodo estrangulado añade tiempo de pausa a la petición que estaba en curso. Llega como latencia p99 y timeouts mientras las gráficas de CPU se ven sanas, así que nadie sospecha del límite."
    },
    {
      "title": "Encontrarlo a mano es lento",
      "body": "Los contadores están por contenedor en los cgroups de cada nodo. Sin una herramienta escribes PromQL sobre series de cAdvisor, lo agrupas por carga, decides qué es grave y editas el YAML tú mismo."
    }
  ],
  "hCompare": "Cómo se compara",
  "compareLead": "VPA y Goldilocks dimensionan los requests a partir del uso, una pregunta distinta de si un límite te está pausando. Funcionan junto a unthrottle, que nunca quita un límite que gestiona un VPA en modo Auto o Recreate.",
  "compareBoth": "Ambos están en este catálogo, endurecidos y fijados por digest:",
  "compareCols": [
    "",
    "unthrottle",
    "VPA",
    "Goldilocks",
    "Alerta sobre cAdvisor"
  ],
  "compareRows": [
    [
      "Lee los contadores de estrangulamiento del kernel",
      "Sí",
      "No, dimensiona requests por uso",
      "No, muestra recomendaciones de VPA",
      "Sí, por contenedor"
    ],
    [
      "Un juicio por carga, a su propio umbral",
      "Sí",
      "No",
      "No",
      "Agregación a mano"
    ],
    [
      "Muestra cuánto pausa cada periodo estrangulado",
      "Sí",
      "No",
      "No",
      "No"
    ],
    [
      "Quita o sube limits.cpu cuando lo autorizas, y lo restaura",
      "Sí",
      "Cambia requests, mantiene la proporción límite/request",
      "No, solo recomienda",
      "No"
    ],
    [
      "Avisa o rechaza un apply que mantiene un límite que estrangula",
      "Sí",
      "No",
      "No",
      "No"
    ],
    [
      "Resultados sin Prometheus",
      "Sí, ThrottleReports y Events",
      "Sí, necesita metrics-server",
      "Necesita VPA",
      "No"
    ]
  ],
  "hSteps": "Cómo funciona",
  "steps": [
    {
      "title": "Medir",
      "body": "Un agente DaemonSet lee <span class=\"font-mono\">nr_throttled</span> y <span class=\"font-mono\">nr_periods</span> de cgroup v2 (o del controlador <span class=\"font-mono\">cpu,cpuacct</span> de v1) para cada contenedor, en solo lectura y sin privilegios, y además <span class=\"font-mono\">cpu.pressure</span> donde el kernel tiene PSI, que capta también esperas de CPU que no causó el límite."
    },
    {
      "title": "Juzgar",
      "body": "El operator mantiene una ventana de 10 minutos por Deployment, StatefulSet, DaemonSet o Job y marca el contenedor estrangulado en el 5% o más de los periodos en que quería ejecutarse. Una anotación <span class=\"font-mono\">throttle-threshold</span> en la carga o en su Namespace fija un umbral más estricto o más laxo, y tras un reinicio la ventana se retoma del último informe en vez de esperar 10 minutos. Dos o más réplicas del operator eligen un líder mediante un Lease."
    },
    {
      "title": "Informar",
      "body": "Un <span class=\"font-mono\">ThrottleReport</span> por carga, con la pausa que cada periodo estrangulado añade a una petición y el umbral con el que se juzgó, más eventos <span class=\"font-mono\">CPUThrottled</span>, alertas y métricas. Una política de admisión opcional avisa, o rechaza, cuando un apply mantiene un límite que estranguló."
    },
    {
      "title": "Arreglar, si lo pides",
      "body": "Anota una carga, o todo su Namespace, y unthrottle quita <span class=\"font-mono\">limits.cpu</span> de sus contenedores estrangulados, manteniendo o fijando <span class=\"font-mono\">requests.cpu</span>, o sube el límite paso a paso hasta un techo que tú fijas. Los pods sueltos y los de Job en ejecución se redimensionan en caliente. El informe muestra el patch exacto antes de que actives nada, <span class=\"font-mono\">restore=true</span> devuelve el límite, y los contenedores excluidos, las cargas que gestiona un VPA y los pods que ancla el CPU Manager conservan el suyo."
    }
  ],
  "hArch": "Arquitectura",
  "archAlt": "Un agente en cada nodo lee cpu.stat de cgroup v2 (o v1); el operador juzga cada carga contra su umbral, escribe ThrottleReports y Events, elimina o sube los límites de las cargas que lo piden, alerta a Alertmanager, envía OTLP y Prometheus lo raspa para el panel de Grafana.",
  "scroll": "Desplaza de lado para ver el diagrama completo.",
  "hInstall": "Instalación",
  "installHelm": "helm: instalar, leer los informes, autorizar",
  "installOther": "otras formas: Go, Docker, binarios",
  "hKeep": "Que el límite no vuelva",
  "keepLead": "Un límite eliminado vuelve con el siguiente despliegue que aún lo declare. <span class=\"font-mono\">unthrottle policy</span> convierte las cargas que corrigió en una política de admisión que deniega, avisa o audita un <span class=\"font-mono\">limits.cpu</span> en ellas, en el motor que ya usa tu clúster. Todos los formatos llevan la misma comprobación; vuelve a ejecutarlo cuando unthrottle corrija más cargas.",
  "keepAlt": "unthrottle policy lista las cargas corregidas e imprime una misma comprobación CEL como ValidatingAdmissionPolicy, ValidatingPolicy de Kyverno o ConstraintTemplate de Gatekeeper; el siguiente despliegue que fije limits.cpu en un contenedor corregido se deniega, avisa o audita.",
  "keepVap": "Kubernetes 1.30+: nada que instalar",
  "keepKyverno": "Kyverno 1.20+: una ValidatingPolicy",
  "keepGatekeeper": "Gatekeeper 3.16+: plantilla y luego restricción",
  "hTele": "Conectado a tu monitorización",
  "tele": [
    {
      "name": "Prometheus",
      "body": "Métricas de cada agente y del operator, con anotaciones de scrape, ServiceMonitor y un PrometheusRule cuya alerta salta con el propio juicio del operator, al umbral de cada carga. También avisa si el operator deja de informar o falta un agente en un nodo donde debería correr."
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
      "body": "Un ConfigMap de dashboard para el sidecar de Grafana: los contenedores que el operator juzga estrangulados, cada uno junto a su umbral, y luego los más estrangulados, la pausa por periodo estrangulado y el uso frente al límite."
    },
    {
      "name": "Eventos de Kubernetes",
      "body": "CPUThrottled, CPULimitRemoved, CPULimitRaised y CPULimitRestored sobre la propia carga."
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
      "body": "1.25 o posterior, containerd o CRI-O, cualquier driver de cgroup. Redimensionar pods en ejecución requiere 1.33 o posterior."
    },
    {
      "name": "Nodos",
      "body": "Linux con cgroup v2: Ubuntu 21.10+, Debian 11+, Fedora 31+, RHEL, Rocky y Alma 9+, Amazon Linux 2023, Bottlerocket, Flatcar, Talos, GKE COS, AKS Azure Linux. En cgroup v1 (Amazon Linux 2, RHEL 8) todo salvo los totales de espera PSI."
    },
    {
      "name": "CPU",
      "body": "amd64 y arm64."
    },
    {
      "name": "Límites",
      "body": "Los nodos Windows no están soportados: no tienen cuota CFS que medir. La ráfaga de CPU (<span class=\"font-mono\">cpu.max.burst</span>) no se lee, porque Kubernetes no tiene un campo para que un pod la pida; cuando lo tenga, unthrottle la tendrá en cuenta."
    }
  ]
};

export default copy;

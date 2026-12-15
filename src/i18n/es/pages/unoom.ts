// Copia de la página del proyecto unoom.
import type { Copy } from '../../en/pages/unoom';

const copy: Copy = {
  "metaTitle": "unoom · QuenchWorks",
  "metaDescription": "unoom encuentra los contenedores de Kubernetes que su límite de memoria mata por OOM, o que viven al borde de él, los reporta por carga de trabajo, alerta y sube el límite donde tú lo autorizas. Código abierto, de QuenchWorks.",
  "h1": "Encuentra los pods que tus límites de memoria están matando",
  "lead": "Cuando un contenedor llega a <code class=\"font-mono text-paper\">limits.memory</code>, el OOM killer lo termina, el pod se reinicia y el siguiente pico lo vuelve a matar. unoom lee los contadores de memoria del kernel en cada nodo, nombra las cargas que mueren o están a punto de morir, sugiere un límite que cabe y lo sube donde tú lo autorizas.",
  "cta": "Ver en GitHub",
  "chart": "Chart de Helm",
  "changelog": "Qué cambió en cada versión",
  "sub": "MIT · Go · nodos Linux con cgroup v2 o v1 · amd64 y arm64",
  "termTitle": "kubectl, en la prueba e2e en kind",
  "termNote": "Salida de la prueba de extremo a extremo en kind: un Deployment que necesita 70 MiB con un límite de 64Mi.",
  "hWhy": "Por qué lo necesitas",
  "why": [
    {"title": "Un contador de reinicios no es una respuesta", "body": "OOMKilled aparece como un reinicio más en un pod. Saber qué cargas mueren, cada cuánto y cuánta memoria les falta exige PromQL sobre kube-state-metrics y cAdvisor que casi nadie escribe."},
    {"title": "Los casi accidentes llegan primero", "body": "Un contenedor que alcanza el 95% de su límite todavía no ha muerto. Lo hará el próximo día de carga. unoom reporta el pico de working set frente al límite, para que lo subas antes de que suene la alerta."},
    {"title": "Elegir el nuevo límite es adivinar", "body": "Un contenedor muerto nunca muestra cuánto necesitaba. unoom sube por pasos con tope hasta que paran las muertes, guarda el primer límite para restaurarlo, y una política evita que el siguiente despliegue lo baje otra vez."}
  ],
  "hCompare": "Cómo se compara",
  "compareLead": "VPA y Goldilocks dimensionan requests a partir del uso durante días. unoom responde una pregunta más concreta y rápida: si este límite mata al contenedor, y qué límite lo evita. Nunca toca una carga que gestiona un VPA en modo Auto o Recreate.",
  "compareBoth": "Ambos vienen en este catálogo, endurecidos y fijados por digest:",
  "compareCols": ["", "unoom", "VPA", "Goldilocks", "Alerta sobre kube-state-metrics"],
  "compareRows": [
    ["Cuenta las muertes por OOM, también de procesos hijos que el contenedor sobrevivió", "Sí", "No", "No", "Solo reinicios"],
    ["Pico de working set frente al límite, por carga", "Sí", "No", "No", "Escribes tú la agregación"],
    ["Sugiere el límite que cabe", "Sí", "Requests, a partir del uso", "Muestra las recomendaciones de VPA", "No"],
    ["Sube limits.memory cuando lo autorizas, con tope, y lo restaura", "Sí", "Cambia requests, mantiene la proporción", "No, solo recomienda", "No"],
    ["Avisa o rechaza un apply que vuelve a bajar un límite", "Sí", "No", "No", "No"],
    ["Resultados sin Prometheus", "Sí, MemoryReports y Events", "Sí, necesita metrics-server", "Necesita VPA", "No"]
  ],
  "hSteps": "Cómo funciona",
  "steps": [
    {"title": "Medir", "body": "Un DaemonSet agente lee de cada contenedor el working set, el límite, <span class=\"font-mono\">memory.peak</span>, los contadores de <span class=\"font-mono\">oom_kill</span> y de límite alcanzado y <span class=\"font-mono\">memory.pressure</span> desde cgroup v2 (o el controlador de memoria de v1), en solo lectura y sin privilegios, y los une con los reinicios del pod y su último motivo de terminación."},
    {"title": "Juzgar", "body": "El operador mantiene una ventana de una hora por Deployment, StatefulSet, DaemonSet o Job y marca un contenedor que murió por OOM en ella, o cuyo pico llegó al 90% de su límite. Una anotación <span class=\"font-mono\">threshold</span> en la carga o su Namespace mueve el umbral. Dos o más réplicas del operador eligen un líder, y uno nuevo parte de los reportes."},
    {"title": "Reportar", "body": "Un <span class=\"font-mono\">MemoryReport</span> por carga con las muertes, el pico, la parte del límite usada y un límite sugerido, más Events <span class=\"font-mono\">OOMKilled</span>, alertas y métricas. Una política de admisión opcional avisa cuando un apply pone un límite por debajo de un pico medido."},
    {"title": "Subir, cuando lo pides", "body": "Anota una carga, o todo su Namespace, y unoom sube <span class=\"font-mono\">limits.memory</span> por 1,5 o al pico más un 25%, hasta el tope que fijes. Un request igual al límite sube con él, así los pods Guaranteed siguen siéndolo. Los pods sueltos y los de Jobs se redimensionan en caliente. El reporte muestra el parche exacto antes de autorizarlo, y <span class=\"font-mono\">restore=true</span> devuelve el primer límite. unoom nunca quita un límite de memoria."}
  ],
  "hArch": "Arquitectura",
  "archAlt": "Un agente en cada nodo lee memory.current, memory.stat, memory.max, memory.peak, memory.events y memory.pressure desde cgroup v2 (o v1); el operador juzga cada carga en una ventana de una hora, escribe MemoryReports y Events, sube los límites autorizados, alerta a Alertmanager, envía OTLP y Prometheus lo raspa para el panel de Grafana.",
  "scroll": "Desplaza hacia el lado para ver el diagrama completo.",
  "hInstall": "Instalación",
  "installHelm": "helm: instala, lee los reportes, autoriza",
  "installOther": "otras vías: Go, Docker, binarios de la versión",
  "hKeep": "Mantener el límite arriba",
  "keepLead": "Un límite subido vuelve a bajar con el siguiente despliegue que todavía fija el valor viejo. <span class=\"font-mono\">unoom policy</span> convierte las cargas que subió en una política de admisión que rechaza, avisa o audita un <span class=\"font-mono\">limits.memory</span> menor en ellas, en el motor que ya usa tu clúster. Un límite mayor siempre pasa.",
  "keepAlt": "unoom policy lista las cargas subidas e imprime una comprobación CEL como ValidatingAdmissionPolicy, ValidatingPolicy de Kyverno o ConstraintTemplate de Gatekeeper; el siguiente despliegue que pone el límite por debajo del valor subido se rechaza, avisa o audita.",
  "keepVap": "Kubernetes 1.30+: nada que instalar",
  "keepKyverno": "Kyverno 1.20+: una ValidatingPolicy",
  "keepGatekeeper": "Gatekeeper 3.16+: plantilla y luego restricción",
  "hTele": "Conectado a tu monitorización",
  "tele": [
    {"name": "Prometheus", "body": "Métricas de cada agente y del operador, con anotaciones de scrape, un ServiceMonitor y una PrometheusRule cuyas alertas saltan con el veredicto del propio operador. También alerta si el operador deja de reportar o falta un agente en un nodo."},
    {"name": "Alertmanager", "body": "MemoryLimitOOMKilled y MemoryLimitNear por contenedor sin memoria suficiente, resueltas cuando se recupera."},
    {"name": "OpenTelemetry", "body": "Las mismas métricas enviadas por OTLP/HTTP a un colector."},
    {"name": "Grafana", "body": "Un ConfigMap de panel para el sidecar de Grafana: los contenedores sin memoria junto a su umbral, los que más mueren por OOM, el pico frente al límite y el PSI de memoria."},
    {"name": "Events de Kubernetes", "body": "OOMKilled, MemoryAtLimit, MemoryLimitRaised y MemoryLimitRestored en la propia carga."}
  ],
  "unthrottle": "unoom es la mitad de memoria de",
  "unthrottleEnd": ", que hace lo mismo con los límites de CPU. Comparten nodo: los agentes escuchan en 9810 y 9820.",
  "hReq": "Requisitos",
  "req": [
    {"name": "Kubernetes", "body": "1.25 o superior, containerd o CRI-O, cualquier driver de cgroup. El redimensionado en caliente de pods sueltos y Jobs necesita 1.33 o superior; las políticas de admisión, 1.30."},
    {"name": "Nodos", "body": "Linux con cgroup v2 o v1. <span class=\"font-mono\">memory.peak</span> necesita kernel 5.19+; sin él, el pico es el mayor working set que muestreó el agente. En v1 no hay totales de PSI."},
    {"name": "CPU", "body": "amd64 y arm64."},
    {"name": "Límites", "body": "unoom sube límites, nunca los quita: un contenedor sin límite de memoria se reporta, pero no hay nada que subir. Un init container que muere por OOM al arrancar también se sube en la plantilla de la carga; los de un pod en marcha ya terminaron, así que no se redimensionan."}
  ]
};

export default copy;

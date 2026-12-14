// Copy for the unthrottle project page.
import type { Copy } from '../../en/pages/unthrottle';

const copy: Copy = {
  "metaTitle": "unthrottle · QuenchWorks",
  "metaDescription": "يجد unthrottle حاويات Kubernetes التي تبطئها حدود المعالج، ويبلّغ عنها لكل حمل عمل، وينبّه، ويزيل الحد حيث توافق. مفتوح المصدر من QuenchWorks.",
  "h1": "اعثر على الـ pods التي تبطئها حدود المعالج",
  "lead": "الحاوية التي لها <code class=\"font-mono text-paper\">limits.cpu</code> تتوقف كلما استهلكت نصيبها من فترة 100 ميلي ثانية، حتى على عقدة خاملة. يبدو متوسط المعالج سليمًا بينما تتعطل الطلبات. يقرأ unthrottle عدادات الخنق في النواة على كل عقدة، ويسمّي أحمال العمل المتضررة، ويرفع الحد حيث توافق.",
  "cta": "على GitHub",
  "chart": "مخطط Helm",
  "sub": "MIT · Go · عقد Linux بـ cgroup v2 · amd64 وarm64",
  "termTitle": "kubectl، في بوابة الإصدار",
  "termNote": "مخرجات بوابة إصدار المخطط على kind: Deployment يستهلك 4 أنوية تحت حد 200m.",
  "hSteps": "كيف يعمل",
  "steps": [
    {
      "title": "يقيس",
      "body": "agent على شكل DaemonSet يقرأ <span class=\"font-mono\">nr_throttled</span> و<span class=\"font-mono\">nr_periods</span> من cgroup v2 لكل حاوية، للقراءة فقط وبلا صلاحيات، مع <span class=\"font-mono\">cpu.pressure</span> حيث تدعم النواة PSI، فيلتقط أيضًا انتظار المعالج الذي لم يسببه الحد."
    },
    {
      "title": "يحكم",
      "body": "يحتفظ الـ operator بنافذة 10 دقائق لكل Deployment أو StatefulSet أو DaemonSet أو Job، ويعلّم الحاوية المخنوقة في 5% أو أكثر من الفترات التي أرادت العمل فيها. وتنتخب نسختان أو أكثر من الـ operator قائدًا عبر Lease."
    },
    {
      "title": "يبلّغ",
      "body": "تقرير <span class=\"font-mono\">ThrottleReport</span> لكل حمل عمل، يذكر مدة التوقف التي تضيفها كل فترة مخنوقة إلى الطلب، مع أحداث <span class=\"font-mono\">CPUThrottled</span> وتنبيهات ومقاييس."
    },
    {
      "title": "يصلح عند الطلب",
      "body": "ضع annotation على حمل العمل فيزيل unthrottle الـ <span class=\"font-mono\">limits.cpu</span> من حاوياته المخنوقة، ويبقي <span class=\"font-mono\">requests.cpu</span> أو يضبطه. ويعرض التقرير الـ patch بالضبط قبل الموافقة، و<span class=\"font-mono\">restore=true</span> يعيد الحد، وتحتفظ أحمال العمل التي يديرها VPA أو يثبّتها CPU Manager بحدودها."
    }
  ],
  "hArch": "البنية",
  "archAlt": "agent على كل عقدة يقرأ cpu.stat من cgroup v2، والـ operator يكتب التقارير والأحداث وينبّه Alertmanager ويرسل OTLP ويجمعه Prometheus.",
  "scroll": "مرّر جانبيًا لرؤية المخطط كاملًا.",
  "hInstall": "التثبيت",
  "installHelm": "helm: التثبيت وقراءة التقارير والموافقة",
  "installOther": "طرق أخرى: Go وDocker وملفات الإصدار",
  "hTele": "متصل بأدوات المراقبة لديك",
  "tele": [
    {
      "name": "Prometheus",
      "body": "مقاييس من كل agent ومن الـ operator، مع annotations للجمع وServiceMonitor وPrometheusRule."
    },
    {
      "name": "Alertmanager",
      "body": "تنبيه CPULimitThrottling لكل حاوية مخنوقة، يُغلق عند توقف الخنق."
    },
    {
      "name": "OpenTelemetry",
      "body": "المقاييس نفسها عبر OTLP/HTTP إلى collector."
    },
    {
      "name": "Grafana",
      "body": "ConfigMap للوحة يلتقطها sidecar الخاص بـ Grafana: أكثر الحاويات اختناقًا، ومدة التوقف لكل فترة مخنوقة، والاستهلاك مقابل الحد."
    },
    {
      "name": "أحداث Kubernetes",
      "body": "CPUThrottled وCPULimitRemoved وCPULimitRestored على حمل العمل نفسه."
    }
  ],
  "stacks": "ويأتي أيضًا جزءًا اختياريًا من حزم",
  "stacksAnd": "و",
  "stacksEnd": ".",
  "hFast": "سريع وخفيف",
  "fastLead": "يراقب كل agent الـ pods على عقدته بدل الاستعلام المتكرر من الـ API server، ويجمع الـ operator كل العقد بالتوازي. أُعيدت كتابة مسح العقدة ليقرأ أشجار kubepods فقط عبر استدعاءات النظام مباشرة.",
  "fastCols": [
    "مسح عقدة واحدة",
    "النسخة الأولى",
    "الآن"
  ],
  "fastRows": [
    [
      "الزمن",
      "13.9 ms",
      "2.47 ms"
    ],
    [
      "الذاكرة",
      "3.59 MB",
      "0.35 MB"
    ],
    [
      "التخصيصات",
      "13,766",
      "3,785"
    ]
  ],
  "fastNote": "قياس Go: عقدة فيها 110 pod بأربع حاويات لكل منها و200 خدمة نظام. أسرع بنسبة 82% وذاكرة أقل بنسبة 90%.",
  "hReq": "المتطلبات",
  "req": [
    {
      "name": "Kubernetes",
      "body": "الإصدار 1.25 أو أحدث، مع containerd أو CRI-O وأي cgroup driver."
    },
    {
      "name": "العقد",
      "body": "Linux بـ cgroup v2: Ubuntu 21.10+ وDebian 11+ وFedora 31+ وRHEL وRocky وAlma 9+ وAmazon Linux 2023 وBottlerocket وFlatcar وTalos وGKE COS وAKS Azure Linux."
    },
    {
      "name": "المعالج",
      "body": "amd64 وarm64."
    },
    {
      "name": "ليس بعد",
      "body": "عقد cgroup v1 (Amazon Linux 2، وRHEL 8 دون <span class=\"font-mono\">systemd.unified_cgroup_hierarchy=1</span>) على خارطة الطريق. عقد Windows لا تملك حصة CFS لقياسها."
    }
  ]
};

export default copy;

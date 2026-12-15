// Copy for the unthrottle project page.
import type { Copy } from '../../en/pages/unthrottle';

const copy: Copy = {
  "metaTitle": "unthrottle · QuenchWorks",
  "metaDescription": "يجد unthrottle حاويات Kubernetes التي تبطئها حدود المعالج، ويبلّغ عنها لكل حمل عمل، وينبّه، ويزيل الحد حيث توافق. مفتوح المصدر من QuenchWorks.",
  "h1": "اعثر على الـ pods التي تبطئها حدود المعالج",
  "lead": "الحاوية التي لها <code class=\"font-mono text-paper\">limits.cpu</code> تتوقف كلما استهلكت نصيبها من فترة 100 ميلي ثانية، حتى على عقدة خاملة. يبدو متوسط المعالج سليمًا بينما تتعطل الطلبات. يقرأ unthrottle عدادات الخنق في النواة على كل عقدة، ويسمّي أحمال العمل المتضررة، ويرفع الحد حيث توافق.",
  "cta": "على GitHub",
  "changelog": "ما الذي تغيّر في كل إصدار",
  "chart": "مخطط Helm",
  "sub": "MIT · Go · عقد Linux بـ cgroup v2 أو v1 · amd64 وarm64",
  "termTitle": "kubectl، في بوابة الإصدار",
  "termNote": "مخرجات بوابة إصدار المخطط على kind: Deployment يستهلك 4 أنوية تحت حد 200m.",
  "hWhy": "لماذا تحتاجه",
  "why": [
    {
      "title": "متوسط الـ CPU يخفيه",
      "body": "يعطي CFS كل حاوية حدّها كحصة في كل فترة من 100 ms. الحاوية التي يرتفع استهلاكها فجأة تستهلك الحصة مبكرًا وتتوقف بقية الفترة، لذا قد يُخنق Pod متوسط استهلاكه 20% من حدّه في نصف فتراته."
    },
    {
      "title": "يظهر كبطء في الاستجابة",
      "body": "كل فترة مخنوقة تضيف وقت توقف إلى الطلب الجاري. يصلك ذلك كزمن استجابة p99 ومهلات منتهية بينما تبدو رسوم الـ CPU سليمة، فلا يشك أحد في الحد."
    },
    {
      "title": "البحث عنه يدويًا بطيء",
      "body": "العدادات موجودة لكل حاوية في cgroups كل عقدة. من دون أداة تكتب PromQL على سلاسل cAdvisor، وتجمعها لكل حمل عمل، وتقرر ما هو سيئ بما يكفي، ثم تعدّل الـ YAML بنفسك."
    }
  ],
  "hCompare": "المقارنة",
  "compareLead": "يحدد VPA وGoldilocks قيم الـ requests من الاستهلاك، وهذا سؤال مختلف عن كون الحد يوقفك. يعملان مع unthrottle، الذي لا يزيل أبدًا حدًا يديره VPA في وضع Auto أو Recreate.",
  "compareBoth": "كلاهما موجود في هذا الكتالوج، مُحصّنان ومثبّتان بالـ digest:",
  "compareCols": [
    "",
    "unthrottle",
    "VPA",
    "Goldilocks",
    "تنبيه على cAdvisor"
  ],
  "compareRows": [
    [
      "يقرأ عدادات الاختناق من النواة",
      "نعم",
      "لا، يحدد الـ requests من الاستهلاك",
      "لا، يعرض توصيات VPA",
      "نعم، لكل حاوية"
    ],
    [
      "حكم واحد لكل حمل عمل، على عتبته",
      "نعم",
      "لا",
      "لا",
      "تكتب التجميع بنفسك"
    ],
    [
      "يبيّن مدة التوقف في كل فترة مخنوقة",
      "نعم",
      "لا",
      "لا",
      "لا"
    ],
    [
      "يزيل limits.cpu أو يرفعه عند موافقتك، ويستعيده",
      "نعم",
      "يغيّر الـ requests ويحافظ على نسبة الحد إلى الطلب",
      "لا، يوصي فقط",
      "لا"
    ],
    [
      "ينبّه أو يرفض apply يُبقي حدًا يخنق",
      "نعم",
      "لا",
      "لا",
      "لا"
    ],
    [
      "نتائج من دون Prometheus",
      "نعم، ThrottleReports وEvents",
      "نعم، يحتاج metrics-server",
      "يحتاج VPA",
      "لا"
    ]
  ],
  "hSteps": "كيف يعمل",
  "steps": [
    {
      "title": "يقيس",
      "body": "agent على شكل DaemonSet يقرأ <span class=\"font-mono\">nr_throttled</span> و<span class=\"font-mono\">nr_periods</span> من cgroup v2 (أو من متحكم <span class=\"font-mono\">cpu,cpuacct</span> في v1) لكل حاوية، للقراءة فقط وبلا صلاحيات، مع <span class=\"font-mono\">cpu.pressure</span> حيث تدعم النواة PSI، فيلتقط أيضًا انتظار المعالج الذي لم يسببه الحد."
    },
    {
      "title": "يحكم",
      "body": "يحتفظ الـ operator بنافذة 10 دقائق لكل Deployment أو StatefulSet أو DaemonSet أو Job، ويعلّم الحاوية المخنوقة في 5% أو أكثر من الفترات التي أرادت العمل فيها. ويضع annotation باسم <span class=\"font-mono\">throttle-threshold</span> على حمل العمل أو على الـ Namespace عتبة أشد أو أرخى، وبعد إعادة التشغيل تُستأنف النافذة من آخر تقرير بدل انتظار 10 دقائق. وتنتخب نسختان أو أكثر من الـ operator قائدًا عبر Lease."
    },
    {
      "title": "يبلّغ",
      "body": "تقرير <span class=\"font-mono\">ThrottleReport</span> لكل حمل عمل، يذكر مدة التوقف التي تضيفها كل فترة مخنوقة إلى الطلب والعتبة التي حُكم بها، مع أحداث <span class=\"font-mono\">CPUThrottled</span> وتنبيهات ومقاييس. وتنبّه سياسة admission اختيارية، أو ترفض، عندما يُبقي apply حدًا سبّب الخنق."
    },
    {
      "title": "يصلح عند الطلب",
      "body": "ضع annotation على حمل العمل، أو على الـ Namespace كله، فيزيل unthrottle الـ <span class=\"font-mono\">limits.cpu</span> من حاوياته المخنوقة، ويبقي <span class=\"font-mono\">requests.cpu</span> أو يضبطه، أو يرفع الحد خطوة بعد خطوة حتى سقف تحدده. وتُعدَّل الـ Pods المستقلة وPods الـ Job أثناء تشغيلها. ويعرض التقرير الـ patch بالضبط قبل الموافقة، و<span class=\"font-mono\">restore=true</span> يعيد الحد، وتحتفظ الحاويات المستثناة وأحمال العمل التي يديرها VPA والـ Pods التي يثبّتها CPU Manager بحدودها."
    }
  ],
  "hArch": "البنية",
  "archAlt": "وكيل على كل عقدة يقرأ cpu.stat من cgroup v2 (أو v1)؛ ويحكم المشغّل على كل حمل عمل بعتبته، ويكتب ThrottleReports والأحداث، ويزيل الحدود أو يرفعها عند الطلب، وينبّه Alertmanager، ويرسل OTLP، ويجمع Prometheus مقاييسه للوحة Grafana.",
  "scroll": "مرّر جانبيًا لرؤية المخطط كاملًا.",
  "hInstall": "التثبيت",
  "installHelm": "helm: التثبيت وقراءة التقارير والموافقة",
  "installOther": "طرق أخرى: Go وDocker وملفات الإصدار",
  "hKeep": "إبقاء الحد محذوفًا",
  "keepLead": "يعود الحد المحذوف مع أول نشر لاحق ما زال يعرّفه. يحوّل <span class=\"font-mono\">unthrottle policy</span> أحمال العمل التي أصلحها إلى سياسة قبول ترفض أو تحذّر أو تدقّق أي <span class=\"font-mono\">limits.cpu</span> عليها، بالمحرك الذي يشغّله عنقودك أصلًا. كل الصيغ تحمل الفحص نفسه؛ أعد تشغيله بعد أن يصلح unthrottle أحمالًا أخرى.",
  "keepAlt": "يسرد unthrottle policy أحمال العمل المُصلَحة ويطبع فحص CEL واحدًا بصيغة ValidatingAdmissionPolicy أو ValidatingPolicy من Kyverno أو ConstraintTemplate من Gatekeeper؛ ويُرفض أو يُحذَّر أو يُدقَّق أول نشر يضع limits.cpu على حاوية مُصلَحة.",
  "keepVap": "Kubernetes 1.30+: لا شيء لتثبيته",
  "keepKyverno": "Kyverno 1.20+: سياسة ValidatingPolicy",
  "keepGatekeeper": "Gatekeeper 3.16+: القالب ثم القيد",
  "hTele": "متصل بأدوات المراقبة لديك",
  "tele": [
    {
      "name": "Prometheus",
      "body": "مقاييس من كل agent ومن الـ operator، مع annotations للجمع وServiceMonitor وPrometheusRule يُطلق تنبيهه بحكم الـ operator نفسه، على عتبة كل حمل عمل. وينبّه أيضًا إذا توقف الـ operator عن الإبلاغ أو غاب agent عن عقدة يجب أن يعمل عليها."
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
      "body": "ConfigMap للوحة يلتقطها sidecar الخاص بـ Grafana: الحاويات التي يحكم الـ operator باختناقها، كلٌّ بجانب عتبته، ثم أكثر الحاويات اختناقًا، ومدة التوقف لكل فترة مخنوقة، والاستهلاك مقابل الحد."
    },
    {
      "name": "أحداث Kubernetes",
      "body": "CPUThrottled وCPULimitRemoved وCPULimitRaised وCPULimitRestored على حمل العمل نفسه."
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
      "body": "الإصدار 1.25 أو أحدث، مع containerd أو CRI-O وأي cgroup driver. وتعديل الـ Pods أثناء تشغيلها يحتاج 1.33 أو أحدث."
    },
    {
      "name": "العقد",
      "body": "Linux بـ cgroup v2: Ubuntu 21.10+ وDebian 11+ وFedora 31+ وRHEL وRocky وAlma 9+ وAmazon Linux 2023 وBottlerocket وFlatcar وTalos وGKE COS وAKS Azure Linux. وعلى cgroup v1 (Amazon Linux 2 وRHEL 8) كل شيء ما عدا إجماليات انتظار PSI."
    },
    {
      "name": "المعالج",
      "body": "amd64 وarm64."
    },
    {
      "name": "الحدود",
      "body": "عقد Windows غير مدعومة: لا تملك حصة CFS لقياسها. ولا يُقرأ الـ burst (<span class=\"font-mono\">cpu.max.burst</span>) لأن Kubernetes لا توفر حقلًا يطلبه به الـ Pod؛ وحين توفره سيأخذه unthrottle في الحكم."
    }
  ]
};

export default copy;

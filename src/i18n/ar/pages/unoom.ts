// نصوص صفحة مشروع unoom.
import type { Copy } from '../../en/pages/unoom';

const copy: Copy = {
  "metaTitle": "unoom · QuenchWorks",
  "metaDescription": "يعثر unoom على حاويات Kubernetes التي يقتلها حد الذاكرة أو التي تعيش عنده، ويبلّغ عنها لكل حمل عمل، وينبّه، ويرفع الحد حيث توافق. مفتوح المصدر من QuenchWorks.",
  "h1": "اعثر على الحاويات التي تقتلها حدود الذاكرة",
  "lead": "حين تبلغ الحاوية <code class=\"font-mono text-paper\">limits.memory</code> ينهيها قاتل OOM، فيُعاد تشغيل الـpod، ثم تقتلها القفزة التالية من جديد. يقرأ unoom عدادات الذاكرة في النواة على كل عقدة، ويسمّي أحمال العمل التي تُقتل أو توشك، ويقترح حدًّا يتسع لها، ويرفعه حيث توافق.",
  "cta": "عرض على GitHub",
  "chart": "مخطط Helm",
  "changelog": "ما الذي تغيّر في كل إصدار",
  "sub": "MIT · Go · عقد Linux على cgroup v2 أو v1 · amd64 و arm64",
  "termTitle": "kubectl، في اختبار kind الشامل",
  "termNote": "مخرجات الاختبار الشامل على kind: Deployment يحتاج 70 MiB تحت حد 64Mi.",
  "hWhy": "لماذا تحتاجه",
  "why": [
    {"title": "عدد مرات إعادة التشغيل ليس جوابًا", "body": "يظهر OOMKilled كإعادة تشغيل إضافية لـpod واحد. معرفة أي أحمال العمل تُقتل، وكم مرة، وبكم ينقصها من الذاكرة تتطلب استعلامات PromQL على kube-state-metrics و cAdvisor لا يكتبها معظم الفرق."},
    {"title": "الحوادث الوشيكة تأتي أولًا", "body": "حاوية تبلغ ذروتها 95% من حدها لم تُقتل بعد، لكنها ستُقتل في أول يوم مزدحم. يبلّغ unoom عن ذروة مجموعة العمل مقابل الحد، فترفعه قبل أن يرنّ التنبيه."},
    {"title": "اختيار الحد الجديد تخمين", "body": "الحاوية المقتولة لا تُظهر أبدًا كم كانت تحتاج. يرفع unoom الحد بخطوات لها سقف حتى يتوقف القتل، ويحفظ الحد الأول لاستعادته، وتمنع سياسةٌ النشرَ التالي من خفضه مجددًا."}
  ],
  "hCompare": "كيف يقارَن",
  "compareLead": "يحدد VPA و Goldilocks الطلبات من الاستخدام على مدى أيام. أما unoom فيجيب عن سؤال أضيق وأسرع: هل هذا الحد يقتل الحاوية، وأي حد يوقف ذلك. ولا يلمس أبدًا حمل عمل يديره VPA في وضع Auto أو Recreate.",
  "compareBoth": "كلاهما في هذا الكتالوج، مقوّى ومثبّت بالـdigest:",
  "compareCols": ["", "unoom", "VPA", "Goldilocks", "تنبيه على kube-state-metrics"],
  "compareRows": [
    ["يعدّ حالات القتل بسبب OOM، ومنها العمليات الفرعية التي نجت منها الحاوية", "نعم", "لا", "لا", "إعادات التشغيل فقط"],
    ["ذروة مجموعة العمل مقابل الحد، لكل حمل عمل", "نعم", "لا", "لا", "تكتب التجميع بنفسك"],
    ["يقترح الحد الذي يتسع", "نعم", "الطلبات، من الاستخدام", "يعرض توصيات VPA", "لا"],
    ["يرفع limits.memory عند موافقتك، بسقف، ويستعيده", "نعم", "يغيّر الطلبات ويحافظ على النسبة", "لا، يوصي فقط", "لا"],
    ["ينبّه أو يرفض تطبيقًا يعيد خفض الحد", "نعم", "لا", "لا", "لا"],
    ["نتائج من دون Prometheus", "نعم، MemoryReports و Events", "نعم، يحتاج metrics-server", "يحتاج VPA", "لا"]
  ],
  "hSteps": "كيف يعمل",
  "steps": [
    {"title": "القياس", "body": "يقرأ وكيل DaemonSet لكل حاوية مجموعة العمل والحد و<span class=\"font-mono\">memory.peak</span> وعدادات <span class=\"font-mono\">oom_kill</span> وبلوغ الحد و<span class=\"font-mono\">memory.pressure</span> من cgroup v2 (أو متحكم الذاكرة في v1)، للقراءة فقط ومن دون صلاحيات، ويربطها بإعادات تشغيل الـpod وآخر سبب لإنهائه."},
    {"title": "الحكم", "body": "يحتفظ المشغّل بنافذة مدتها ساعة لكل Deployment أو StatefulSet أو DaemonSet أو Job، ويعلّم الحاوية التي قُتلت بسبب OOM خلالها أو بلغت ذروتها 90% من حدها. يغيّر تعليق <span class=\"font-mono\">threshold</span> على حمل العمل أو الـNamespace هذا العتبة. تنتخب نسختان أو أكثر من المشغّل قائدًا، ويبدأ القائد الجديد من التقارير."},
    {"title": "التقرير", "body": "<span class=\"font-mono\">MemoryReport</span> واحد لكل حمل عمل فيه حالات القتل والذروة ونسبة ما استُخدم من الحد وحدّ مقترح، مع أحداث <span class=\"font-mono\">OOMKilled</span> وتنبيهات ومقاييس. وتنبّه سياسة قبول اختيارية حين يضع تطبيقٌ حدًّا أقل من ذروة مقيسة."},
    {"title": "الرفع، عند الطلب", "body": "علّق حمل عمل، أو الـNamespace كله، فيرفع unoom قيمة <span class=\"font-mono\">limits.memory</span> بمعامل 1.5 أو إلى الذروة زائد 25%، حتى سقف تحدده. والطلب المساوي للحد يرتفع معه، فتبقى الـpods من فئة Guaranteed كما هي. وتُعاد تهيئة الـpods المنفردة و pods المهام في مكانها. يعرض التقرير الرقعة نفسها قبل موافقتك، و<span class=\"font-mono\">restore=true</span> يعيد الحد الأول. لا يزيل unoom حد الذاكرة أبدًا."}
  ],
  "hArch": "البنية",
  "archAlt": "وكيل على كل عقدة يقرأ memory.current و memory.stat و memory.max و memory.peak و memory.events و memory.pressure من cgroup v2 (أو v1)؛ ويحكم المشغّل على كل حمل عمل خلال نافذة مدتها ساعة، ويكتب MemoryReports و Events، ويرفع الحدود الموافق عليها، وينبّه Alertmanager، ويرسل OTLP، ويجمع Prometheus مقاييسه للوحة Grafana.",
  "scroll": "مرّر أفقيًا لرؤية المخطط كاملًا.",
  "hInstall": "التثبيت",
  "installHelm": "helm: ثبّت، اقرأ التقارير، وافق",
  "installOther": "طرق أخرى: Go و Docker وملفات الإصدار",
  "hKeep": "إبقاء الحد مرتفعًا",
  "keepLead": "الحد المرفوع ينخفض مع النشر التالي الذي ما زال يضع القيمة القديمة. يحوّل <span class=\"font-mono\">unoom policy</span> أحمال العمل التي رفعها إلى سياسة قبول ترفض أو تنبّه أو تدقّق قيمة <span class=\"font-mono\">limits.memory</span> أقل عليها، في المحرك الذي يشغّله عنقودك. والحد الأعلى يمر دائمًا.",
  "keepAlt": "يسرد unoom policy أحمال العمل المرفوعة ويطبع فحص CEL واحدًا بصيغة ValidatingAdmissionPolicy أو ValidatingPolicy في Kyverno أو ConstraintTemplate في Gatekeeper؛ والنشر التالي الذي يضع الحد دون القيمة المرفوعة يُرفض أو يُنبَّه عليه أو يُدقَّق.",
  "keepVap": "Kubernetes 1.30+: لا شيء لتثبيته",
  "keepKyverno": "Kyverno 1.20+: سياسة ValidatingPolicy",
  "keepGatekeeper": "Gatekeeper 3.16+: القالب ثم القيد",
  "hTele": "موصول بأدوات المراقبة لديك",
  "tele": [
    {"name": "Prometheus", "body": "مقاييس من كل وكيل ومن المشغّل، مع تعليقات الجمع و ServiceMonitor و PrometheusRule تنطلق تنبيهاتها بحكم المشغّل نفسه. وينبّه أيضًا إذا توقف المشغّل عن التقرير أو غاب وكيل عن عقدة."},
    {"name": "Alertmanager", "body": "تنبيها MemoryLimitOOMKilled و MemoryLimitNear لكل حاوية تنقصها الذاكرة، ويُحلّان عند تعافيها."},
    {"name": "OpenTelemetry", "body": "المقاييس نفسها مرسلة عبر OTLP/HTTP إلى مجمّع."},
    {"name": "Grafana", "body": "ConfigMap للوحة مع الحاوية الجانبية لـGrafana: الحاويات التي تنقصها الذاكرة بجانب عتبتها، والأكثر قتلًا بسبب OOM، والذروة مقابل الحد، و PSI للذاكرة."},
    {"name": "أحداث Kubernetes", "body": "OOMKilled و MemoryAtLimit و MemoryLimitRaised و MemoryLimitRestored على حمل العمل نفسه."}
  ],
  "unthrottle": "unoom هو نصف الذاكرة من",
  "unthrottleEnd": "، الذي يفعل الشيء نفسه لحدود المعالج. يتشاركان العقدة: يستمع الوكيلان على 9810 و 9820.",
  "hReq": "المتطلبات",
  "req": [
    {"name": "Kubernetes", "body": "الإصدار 1.25 أو أحدث، مع containerd أو CRI-O وأي مشغّل cgroup. تحتاج إعادة تهيئة الـpods المنفردة والمهام في مكانها إلى 1.33 أو أحدث، وسياسات القبول إلى 1.30."},
    {"name": "العقد", "body": "Linux على cgroup v2 أو v1. يحتاج <span class=\"font-mono\">memory.peak</span> إلى النواة 5.19 أو أحدث؛ ومن دونه تكون الذروة أعلى مجموعة عمل سجّلها الوكيل. لا توجد مجاميع PSI على v1."},
    {"name": "المعالج", "body": "amd64 و arm64."},
    {"name": "الحدود", "body": "يرفع unoom الحدود ولا يزيلها: الحاوية التي لا حد ذاكرة لها يُبلَّغ عنها، لكن لا شيء لرفعه. وحاوية init التي تُقتل بسبب OOM أثناء الإقلاع يُرفع حدها في قالب حمل العمل أيضًا؛ أما حاويات init في pod يعمل فقد انتهت، فلا تُعاد تهيئتها."}
  ]
};

export default copy;

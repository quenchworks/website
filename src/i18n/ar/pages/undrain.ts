import type { Copy } from '../../en/pages/undrain';

const copy: Copy = {
  metaTitle: 'undrain · QuenchWorks',
  metaDescription: 'يجد undrain ما يمنع إخلاء عقدة في Kubernetes، ويقول السبب لكل pod، ويبلّغ عنه حسب PodDisruptionBudget، ويمنع الـ pods المعطلة من حجز العقدة حيث تسمح. مفتوح المصدر، من QuenchWorks.',
  h1: 'اعرف ما يمنع إخلاء العقدة قبل أن تبدأ',
  lead: 'قد تنتظر ترقية العقدة ساعات بسبب pod واحد، بينما يكرر <code class="font-mono text-paper">kubectl drain</code> الجملة نفسها. يقولها عن ميزانية تنتظر pod وعن ميزانية لا يمكن أن تتحقق أبدًا. يميّز undrain بينهما، في كل العقد، قبل أن تبدأ الترقية.',
  cta: 'عرض على GitHub',
  chart: 'مخطط Helm',
  changelog: 'ما تغيّر في كل إصدار',
  sub: 'MIT · Go · Deployment واحد بلا وكيل على العقد · amd64 و arm64',
  termTitle: 'undrain check، من اختبار kind الشامل',
  termNote: 'من الاختبار الشامل على kind، مختصرًا. يسأل الاختبار خادم الـ API عن كل pod أيضًا، ويجب أن يتفق الجوابان.',
  hWhy: 'لماذا تحتاجه',
  why: [
    { title: 'جملة واحدة ومشكلتان', body: 'الميزانية التي يعطلها pod معطل تنفرج حين يتعافى. والميزانية التي تغطي pod واحدًا يجب أن يبقى لا تنفرج أبدًا. يجيب Kubernetes عن الحالتين بالكلمات نفسها.' },
    { title: 'الإخلاء ينتظر بلا نهاية', body: 'يعيد kubectl drain المحاولة كل خمس ثوانٍ، وليس له حد زمني افتراضيًا. أما الترقيات المُدارة فتنتظر ثم تفشل أو تفرض الإخلاء.' },
    { title: 'الـ pods المعطلة تحجز عقدًا سليمة', body: 'تحمي الميزانية افتراضيًا الـ pods غير الجاهزة أيضًا. وحين تكون الجاهزة قليلة جدًا لا يمكن إخلاء حتى المعطلة.' },
  ],
  hSteps: 'كيف يعمل',
  steps: [
    { title: 'الفحص', body: 'يسرد <span class="font-mono">undrain check</span> كل pod لا يمكن إخلاؤه الآن، مع السبب. لا شيء للتثبيت، ولا يُخلي شيئًا. ورمز الخروج 3 يوقف سكربت الترقية.' },
    { title: 'الحكم', body: 'يتبع واجهة الإخلاء نفسها: ميزانيتان، أو ميزانية لا تسمح أبدًا، أو pods جاهزة قليلة جدًا. وتُستثنى pods الـ DaemonSet والثابتة كما يتركها الإخلاء.' },
    { title: 'التقرير', body: 'يحتفظ المشغّل بـ <span class="font-mono">DrainReport</span> واحد لكل ميزانية، فيه السبب والعقد التي تحجزها وما قد يفيد. ولا يُبلَّغ عن طرح يستغرق لحظة.' },
    { title: 'الإصلاح عند الطلب', body: 'ضع الوسم على ميزانية أو على الـ Namespace، فيصبح إخلاء الـ pods غير الجاهزة ممكنًا. ويعيد <span class="font-mono">restore=true</span> السياسة. ولا تتغير <span class="font-mono">minAvailable</span> و<span class="font-mono">maxUnavailable</span> أبدًا.' },
  ],
  hInstall: 'التثبيت',
  installHelm: 'helm: ثبّت، واقرأ التقارير، ووافق',
  installOther: 'طرق أخرى: Go وDocker وملفات الإصدار',
  siblings: 'undrain هو شقيق العقد لكل من',
  siblingsAnd: 'للمعالج، و',
  siblingsMemory: 'للذاكرة، و',
  siblingsDisk: 'للقرص، و',
  siblingsEnd: 'للفحوص.',
  hReq: 'المتطلبات',
  req: [
    { name: 'Kubernetes', body: 'اختُبر على 1.37. يمنح المخطط قراءة الـ pods والـ namespaces والميزانيات، وتعديل الميزانيات فقط حين يكون <span class="font-mono">operator.remediate</span> مفعّلًا. ولا يملك صلاحية الإخلاء.' },
    { name: 'المعالج', body: 'amd64 و arm64.' },
    { name: 'الحدود', body: 'لا يقول هل تتسع عقدة أخرى للـ pods، ويتجاهل الوسوم التي لا يقرؤها إلا التحجيم التلقائي. والجواب عن هذه اللحظة.' },
  ],
};

export default copy;

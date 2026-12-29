import type { Copy } from '../../en/pages/unprobe';

const copy: Copy = {
  metaTitle: 'unprobe · QuenchWorks',
  metaDescription: 'يعثر unprobe على حاويات Kubernetes التي يعيد فحص liveness الخاص بها تشغيلها مرة بعد مرة، ويقول لماذا أخفق الفحص، ويبلّغ عنها حسب عبء العمل، ويمنح الفحص وقتًا أطول حيث تسمح. مفتوح المصدر، من QuenchWorks.',
  h1: 'اعثر على الحاويات السليمة التي تعيد فحوصك تشغيلها',
  lead: 'فحص liveness الصارم أكثر من اللازم يعيد تشغيل حاوية تعمل. ولا يعرض <code class="font-mono text-paper">kubectl get pod</code> إلا انهيارًا متكررًا برمز خروج 137. يقرأ unprobe أحداث kubelet، ويميّز فحصًا نفد وقته من فحص محق، ويمنح الأول وقتًا أطول حيث تسمح.',
  cta: 'عرض على GitHub',
  chart: 'مخطط Helm',
  changelog: 'ما تغيّر في كل إصدار',
  sub: 'MIT · Go · Deployment واحد بلا وكيل على العقد · amd64 و arm64',
  termTitle: 'unprobe top، في اختبار kind الشامل',
  termNote: 'مخرجات الاختبار الشامل على kind: فحصان نفد وقتهما، وفحص محق.',
  hWhy: 'لماذا تحتاجه',
  why: [
    { title: 'يبدو كأنه شيء آخر', body: 'رمز الخروج 137 مع السبب Error يشبه القتل بسبب الذاكرة أو خللًا في البرنامج. أحداث kubelet وحدها تسمّي الفحص، ويحذفها خادم الـ API بعد ساعة.' },
    { title: 'معظم الإصلاحات تخمين', body: 'تُرفع كل أرقام الفحص أو يُحذف كله. يسمّي unprobe القيمة التي نفدت: كم قد يستغرق البدء، أو كم قد يستغرق فحص واحد.' },
    { title: 'بعض الفحوص محق', body: 'الفحص الذي يعيد تشغيل حاوية معطلة يؤدي عمله. إن تلقّى الفحص جوابًا بخطأ، أو توقفت الحاوية عن الإجابة، يقول unprobe ذلك ولا يمس الفحص.' },
  ],
  hSteps: 'كيف يعمل',
  steps: [
    { title: 'السرد', body: 'كل 30 ثانية يسرد المشغّل الـ pods وأحداث <span class="font-mono">Killing</span> و<span class="font-mono">Unhealthy</span> من kubelet. بلا DaemonSet، وبلا ربط مجلدات من المضيف، وبلا وصول إلى kubelet.' },
    { title: 'الحكم', body: 'الفحص الذي نفد وقته جواب بطيء. والاتصال المرفوض الذي يقتل عند أول فرصة بعد البدء بدء بطيء. وكل ما عدا ذلك يُعد إخفاقًا.' },
    { title: 'التقرير', body: 'تُجمع الـ pods تحت الـ Deployment أو StatefulSet أو DaemonSet أو Job التابعة لها. ويجمع <span class="font-mono">ProbeReport</span> واحد لكل عبء عمل مرات القتل والسبب ورسالة kubelet وما قد يفيد، ويبقى بعد زوال الأحداث.' },
    { title: 'التوسيع عند الطلب', body: 'ضع الوسم على عبء العمل أو على الـ Namespace، فيضيف unprobe <span class="font-mono">startupProbe</span> أو يرفع <span class="font-mono">timeoutSeconds</span> حتى سقف محدد. ويعيد <span class="font-mono">restore=true</span> القيم الأولى. لا يجعل أي فحص أكثر صرامة، ولا يغيّر فحص readiness أبدًا.' },
  ],
  hInstall: 'التثبيت',
  installHelm: 'helm: ثبّت، واقرأ التقارير، ووافق',
  installOther: 'طرق أخرى: Go وDocker وملفات الإصدار',
  siblings: 'unprobe هو شقيق الفحوص لكل من',
  siblingsAnd: 'للمعالج، و',
  siblingsMemory: 'للذاكرة، و',
  siblingsEnd: 'للقرص.',
  hReq: 'المتطلبات',
  req: [
    { name: 'Kubernetes', body: 'اختُبر على 1.37. يمنح المخطط قراءة الـ pods والأحداث، وتعديل أحمال العمل فقط حين يكون <span class="font-mono">operator.remediate</span> مفعّلًا.' },
    { name: 'المعالج', body: 'amd64 و arm64.' },
    { name: 'الحدود', body: 'يرسل kubelet أحداثًا قليلة عن حاوية يتكرر تشغيلها، لذا فعدد مرات القتل حد أدنى. الـ Pods المستقلة والـ Jobs يُبلَّغ عنها فقط، لأن الفحص لا يتغير على pod يعمل.' },
  ],
};

export default copy;

// نصوص صفحة مشروع unevict.
import type { Copy } from '../../en/pages/unevict';

const copy: Copy = {
  metaTitle: 'unevict · QuenchWorks',
  metaDescription: 'يعثر unevict على حاويات Kubernetes التي يطردها kubelet بسبب التخزين المؤقت، أو يوشك على طردها، ويسمّي الفحص الذي أطلق الطرد، ويجمعها حسب عبء العمل، ويرفع الحد حيث تسمح. مفتوح المصدر، من QuenchWorks.',
  h1: 'اعثر على الحاويات التي تطردها حدود القرص لديك',
  lead: 'الحاوية التي لها <code class="font-mono text-paper">limits.ephemeral-storage</code> أو <code class="font-mono text-paper">sizeLimit</code> لمجلد emptyDir تُطرد، بلا مهلة، لحظة تجاوز طبقة الكتابة أو السجلات أو المجلدات للحد. يقرأ unevict الأرقام التي يقيسها kubelet أصلًا، ويسمّي الفحص الذي أطلق الطرد، ويقترح حدًا يتسع، ويرفعه حيث تسمح.',
  cta: 'عرض على GitHub',
  chart: 'مخطط Helm',
  changelog: 'ما تغيّر في كل إصدار',
  sub: 'MIT · Go · Deployment واحد بلا وكيل على العقد · amd64 و arm64',
  termTitle: 'kubectl، في اختبار kind الشامل',
  termNote: 'مخرجات الاختبار الشامل على kind: حاويات طردها kubelet، وواحدة ضمن حدودها.',
  hWhy: 'لماذا تحتاجه',
  why: [
    {
      title: 'كلمة Evicted لا تقول السبب',
      body: 'تنتهي الحاوية بحالة Failed وسبب Evicted، ويشغّل المتحكم بها حاوية جديدة. أيّ فحص أطلق الطرد، emptyDir أم مجموع الحاوية أم حاوية واحدة، وما الذي ملأها، موجود في رسالة لا تعرضها معظم اللوحات.',
    },
    {
      title: 'يفحص kubelet بترتيب ثابت',
      body: 'فحص الـ pod يحسب مجلدات emptyDir وفحص الحاوية لا يحسبها، لذلك الـ pod الذي فيه حاوية واحدة ومجلد تخزين مؤقت يُطرد غالبًا بفحص الـ pod أولًا. يبلّغ unevict عن الفحص الذي استخدمه kubelet فعلًا.',
    },
    {
      title: 'ضغط العقدة مشكلة أخرى',
      body: 'الـ pod الذي طُرد لأن العقدة نفد قرصها كان ضمن حدوده. يعدّ unevict هذه الحالات على حدة ولا يرفع حدًا بسببها أبدًا.',
    },
  ],
  hSteps: 'كيف يعمل',
  steps: [
    {
      title: 'الحصر',
      body: 'كل 30 ثانية يسرد المشغّل الحاويات ويسجّل كل واحدة طردها kubelet بسبب التخزين المحلي، مع الفحص الذي تسمّيه رسالتها.',
    },
    {
      title: 'القياس',
      body: 'يقرأ <span class="font-mono">/stats/summary</span> لكل عقدة عبر وكيل العقد في خادم API: لكل حاوية طبقة الكتابة والسجلات، ولكل pod كل مجلد emptyDir. بلا DaemonSet، وبلا تركيب من المضيف، وبلا صلاحيات خاصة.',
    },
    {
      title: 'التقرير',
      body: 'تُجمع الحاويات تحت Deployment أو StatefulSet أو DaemonSet أو Job التابعة لها. يسمّي <span class="font-mono">StorageReport</span> واحد لكل عبء عمل الفحص، ويقسم الذروة إلى طبقة الكتابة والسجلات والمجلدات، ويقترح حدًا. ويسجّل Event كل طرد جديد.',
    },
    {
      title: 'الرفع، عند الطلب',
      body: 'ضع تعليقًا توضيحيًا على عبء العمل أو على الـ Namespace، فيرفع unevict قيمة <span class="font-mono">limits.ephemeral-storage</span> أو <span class="font-mono">sizeLimit</span> لمجلد emptyDir بمعامل 1.5 أو إلى الذروة مع 25%، بسقف 20Gi. ويعيد <span class="font-mono">restore=true</span> القيم الأولى. لا يخفض unevict أي قيمة ولا يزيل أي حد.',
    },
  ],
  hInstall: 'التثبيت',
  installHelm: 'helm: ثبّت، واقرأ التقارير، وفعّل الرفع',
  installOther: 'طرق أخرى: Go و Docker وملفات الإصدار',
  siblings: 'unevict هو شقيق القرص لـ',
  siblingsAnd: 'للمعالج و',
  siblingsEnd: 'للذاكرة.',
  hReq: 'المتطلبات',
  req: [
    { name: 'Kubernetes', body: 'ملخص إحصاءات kubelet عبر وكيل العقد في خادم API؛ يمنح المخطط صلاحية get على <span class="font-mono">nodes/proxy</span>، وقراءة الحاويات والأحداث، وصلاحية patch على أعباء العمل فقط عند تفعيل <span class="font-mono">operator.remediate</span>.' },
    { name: 'المعالج', body: 'amd64 و arm64.' },
    { name: 'الحدود', body: 'يرفع unevict الحدود ولا يضيفها ولا يزيلها: الـ pod الذي ليس له حد للتخزين المؤقت ولا sizeLimit لا يُطرد إلا بضغط العقدة. أما الـ Pods المنفردة والـ Jobs فيُبلَّغ عنها فقط، لأن التخزين المؤقت لا يتغير في pod قيد التشغيل.' },
  ],
};

export default copy;

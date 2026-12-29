// Copy for the projects page.
import type { Copy } from '../../en/pages/projects';

const copy: Copy = {
  metaTitle: 'المشاريع · QuenchWorks',
  metaDescription: 'أدوات مفتوحة المصدر يبنيها QuenchWorks وينشرها إلى جانب الكتالوج، لكل منها صورة موقّعة ومخطط Helm.',
  h1: 'المشاريع',
  lead: 'أدوات نكتبها بأنفسنا لمشكلات نواجهها أثناء تشغيل الكتالوج. تُنشر كل منها كما يُنشر الكتالوج: صورة موقّعة، ومخطط Helm، وشيفرتها المصدرية على GitHub.',
  open: 'اقرأ عن {name}',
  source: 'الشيفرة المصدرية',
  chart: 'مخطط Helm',
  image: 'صورة الحاوية',
  items: [
    {
      slug: 'unthrottle',
      name: 'unthrottle',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'يحدّد حاويات Kubernetes التي تبطئها حدود المعالج، ويعرضها لكل حمل عمل، ويطلق التنبيهات، ويزيل الحد حيث تختار ذلك.',
    },
    {
      slug: 'unoom',
      name: 'unoom',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'يعثر على حاويات Kubernetes التي تقتلها حدود الذاكرة أو توشك، ويبلّغ عنها لكل حمل عمل، وينبّه، ويرفع الحد حيث توافق.',
    },
    {
      slug: 'unevict',
      name: 'unevict',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'يعثر على حاويات Kubernetes التي يطردها kubelet بسبب التخزين المؤقت، أو يوشك على طردها، ويسمّي الفحص الذي أطلق الطرد، ويبلّغ عنها حسب عبء العمل، ويرفع الحد حيث تسمح.',
    },
    {
      slug: 'unprobe',
      name: 'unprobe',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'يعثر على حاويات Kubernetes التي يعيد فحص liveness الخاص بها تشغيلها، ويقول لماذا أخفق الفحص، ويبلّغ عنها حسب عبء العمل، ويمنح الفحص وقتًا أطول حيث تسمح.',
    },
    {
      slug: 'undrain',
      name: 'undrain',
      meta: 'MIT · Go · amd64 + arm64',
      summary: 'يجد ما يمنع إخلاء عقدة في Kubernetes، ويقول السبب لكل pod، ويبلّغ عنه حسب PodDisruptionBudget، ويمنع الـ pods المعطلة من حجز العقدة حيث تسمح.',
    },
    {
      slug: 'qwdiff',
      name: 'qwdiff',
      meta: 'MIT · Go · Linux + macOS + Windows',
      summary: 'يقارن بين صورتَي حاوية ويُظهر ما تغيّره الترقية: الثغرات المُصلحة والجديدة، والحزم، والملفات التنفيذية، وإعدادات التشغيل، والحجم، مع رمز خروج لـ CI.',
      imageOnly: true,
    },
  ],
};

export default copy;

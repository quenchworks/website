// Copy for the docs/index page.
import type { Copy } from '../../en/pages/docs';

const copy: Copy = {
  n0FixableCves: 'صفر ثغرات قابلة للإصلاح',
  aHardTrivyGate: 'بوابة Trivy صارمة؛ أي ثغرة قابلة للإصلاح تُفشل البناء، فلا يُطرح شيء غير نظيف.',
  builtFromSource: 'مبنية على Wolfi',
  compiledOnWolfiWith: 'من المصدر أو الإصدار الرسمي، بـ melange + apko. لا Dockerfile، ولا شيء موروث.',
  nonrootReadOnly: 'بدون صلاحيات الجذر، للقراءة فقط',
  uid1001ReadOnly: 'تعمل الـ charts دون صلاحيات الجذر (معظمها بالمعرّف uid 1001)، بنظام ملفات جذر للقراءة فقط ودون أي صلاحيات Linux إضافية.',
  multiArch: 'متعددة المعماريات',
  linuxAmd64LinuxArm64: 'linux/amd64 + linux/arm64، فهرس موقّع واحد.',
  signed: 'موقّعة',
  cosignKeylessTiedTo: 'cosign دون مفتاح، مربوطة بمسار عمل البناء ومُسجّلة في Rekor.',
  pinnedByDigest: 'مثبّتة بالبصمة الرقمية',
  chartsReferenceImagesBy: 'تشير المخططات إلى الصور عبر sha256، لا عبر وسم متغيّر.',
  docs: 'docsAr',
  metaTitle: 'التوثيق · QuenchWorks',
  metaDescription: 'كيف تثبّت صور ومخططات QuenchWorks وتتحقّق منها وتثبّتها بالبصمة وتضبطها وتهاجر إليها.',
  docs2: 'التوثيق',
  shortPracticalGuidesFor: 'أدلّة قصيرة وعملية لاستخدام الكتالوج. ثبّت شيئًا، وتأكّد أنك تستطيع الوثوق به، وثبّته بالبصمة، واضبطه.',
  guides: 'الأدلّة',
  buildImages: 'بناء الصور',
  reference: 'المرجع',
  lookingForASpecific: 'تبحث عن قاعدة بيانات بعينها؟ تصفّح',
  allCharts: 'كل المخططات',
  or: 'أو',
  allImages: 'كل الصور',
};

export default copy;

// Copy for the faq page.
import type { Copy } from '../../en/pages/faq';

const copy: Copy = {
  isItReallyFree: 'هل هو مجاني فعلًا؟',
  yesTheImagesAnd: 'نعم. الصور والمخططات مرخّصة بموجب MIT ومنشورة إلى GitHub Container Registry تحت ghcr.io/quenchworks. لا حساب لإنشائه، ولا مستودع لإضافته، ولا طبقة مدفوعة. تسحب ما تحتاجه وتشغّله.',
  howIsThisDifferent: 'بماذا يختلف هذا عن Bitnami؟',
  broadcomMovedBitnamiS: 'نقلت Broadcom صور Bitnami المصانة إلى Bitnami Secure Images، وهو اشتراك مدفوع، ونقلت الصور المجانية القديمة إلى سجلّ Bitnami Legacy مجمّد لا يتلقّى تحديثات. QuenchWorks إعادة بناء مستقلة من المصدر: مُحصّنة، وتجتاز بوابة الثغرات عند البناء، وموقّعة، ومثبّتة بالبصمة الرقمية، تُبقى حديثة ومجانية. وهو غير تابع لـ Bitnami ولا يُعيد استخدام مخططاتها.',
  howIsThisDifferent2: 'بماذا يختلف هذا عن Chainguard؟',
  chainguardOffersHardenedImages: 'تقدّم Chainguard صورًا مُحصّنة. مجموعة Starter صغيرة مجانية، وبقية الكتالوج والإصدارات الأقدم خلف اشتراك مدفوع. ينشر QuenchWorks صوره ومخططاته المُحصّنة والحديثة مجانًا. والاثنان غير مرتبطين.',
  howDoITrust: 'كيف أثق بما أسحبه وأتحقّق منه؟',
  everyImageIsBuilt: 'كل صورة مبنية من المصدر على Wolfi، وموقّعة بـ cosign دون مفتاح عبر Sigstore، ومثبّتة بالبصمة الرقمية. تحمل كل واحدة أيضًا قائمة مكوّنات برمجية SPDX وشهادة منشأ بناء SLSA على البصمة الرقمية نفسها، يمكنك التحقّق منها بنفسك عبر GitHub CLI. يُثبت التوقيع مَن بناها، ويُثبت المنشأ كيف بُنيت، وتُخبرك قائمة المكوّنات بما بداخلها. راجع توثيق SBOM والمنشأ وصفحة الأمان للأوامر الدقيقة.',
  whatAboutLicensing: 'وماذا عن الترخيص؟',
  theQuenchworksPackagingIs: 'تغليف QuenchWorks مرخّص بموجب MIT. يحتفظ البرنامج داخل كل صورة بترخيصه الرسمي الخاص، المعروض في كل صفحة كتالوج. وحيث يكون التطبيق متاح المصدر بدل أن يكون نظيف OSI، يُشير الكتالوج إلى ذلك ويوجّه إلى بديل نظيف. يشرح توثيق الترخيص ما يُعدّ نظيفًا، وما يُعدّ متاح المصدر، والبدائل المُوصى بها.',
  isThereSupport: 'هل هناك دعم؟',
  supportIsCommunityAnd: 'الدعم مجتمعي وببذل الجهد عبر مستودعات GitHub: افتح مشكلة لعلّة، أو ثغرة، أو طلب تطبيق جديد. لا يوجد عقد دعم مدفوع. يُصان الكتالوج نفسه بنشاط، ويُسجّل سجلّ التغييرات ما يُطرح.',
  howOftenIsEverything: 'كم مرة يُعاد بناء كل شيء؟',
  everyPublishedImageIs: 'تُفحص كل صورة منشورة كل ليلة. الصورة التي فيها ثغرة قابلة للإصلاح يُعاد بناؤها من المصدر في الليلة نفسها (حتى 15 صورة في الليلة، والبقية في الليالي التالية)، ويُعاد تثبيت مخططها على البصمة الجديدة في إصدار لاحق. الصور المعلّقة بانتظار إصلاح من المصدر وصور نهاية الدعم لا يُعاد بناؤها، وتقرير الأمان يسردها.',
  canIRunMy: 'هل يمكنني تشغيل صورتي الخاصة أو مستخدمي أو صلاحياتي مع مخطط من QuenchWorks؟',
  yesEveryChartTakes: 'نعم. يقبل كل مخطط image.registry وimage.repository مع image.digest لصورتك الخاصة، أو image.tag مع image.digest فارغ. تضبط podSecurityContext.runAsUser وrunAsGroup وfsGroup المستخدم والمجموعة اللذين يعمل بهما الـ pod فوق الإعدادات المحصّنة. وتتيح serviceAccount.create وserviceAccount.name، وفي المخططات التي تستدعي واجهة Kubernetes rbac.create، استخدام حساب خدمة وصلاحيات RBAC خاصة بك. تبقى القيم الافتراضية مثبّتة بالبصمة على صورة QuenchWorks. يجب أن تعمل صورتك بمستخدم غير جذري على نظام ملفات جذري للقراءة فقط، مثل صورنا.',
  faqQuenchworks: 'الأسئلة الشائعة · QuenchWorks',
  commonQuestionsAboutQuenchworks: 'أسئلة شائعة حول QuenchWorks: هل هو مجاني، وكيف يقارن بـ Bitnami وChainguard، وكيف تتحقّق مما تسحبه، والترخيص، والدعم، ووتيرة إعادة البناء.',
  faq: 'الأسئلة الشائعة',
  questionsAnswered: 'أسئلة، مُجابة',
  theThingsPeopleAsk: "أكثر ما يسأل عنه الناس بشأن كتالوج مجاني ومُحصّن: كم يكلّف، وكيف يقارن، وكيف يمكنك\n        فحص كل شيء بنفسك.",
  browseByCategory: 'تصفّح حسب الفئة',
  jumpStraightIntoA: 'انتقل مباشرةً إلى شريحة من الكتالوج. كل فئة مجموعة مستقلّة قابلة للزحف ومُقسّمة إلى صفحات.',
  imagesByCategory: 'الصور حسب الفئة →',
  stillUnsureThe: 'ما زلت غير متأكّد؟ تُظهر صفحتا',
  sbomProvenance: 'SBOM والمنشأ',
  and: 'و',
  security: 'الأمان',
  pagesShowHowTo: 'كيف تتحقّق من عملية سحب، ويغطّي توثيق',
  licensing: 'الترخيص',
  docCoversWhatIs: 'ما هو نظيف وما هو متاح المصدر.',
};

export default copy;

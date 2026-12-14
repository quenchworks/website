// Runtime (base image) pages.
export default {
  // خاص ببيئة التشغيل
  'runtime.base.heading': 'استخدمها كصورة أساس',
  'runtime.base.intro':
    'أشِر إليها في سطر FROM داخل ملف Dockerfile. تعمل بدون صلاحيات الجذر، بنظام ملفات جذر للقراءة فقط، ومبنية لـ amd64 و arm64.',
  'runtime.base.orPull': 'أو اسحبها مباشرة',
  'runtime.field.versionLine': 'خط الإصدار',
  'runtime.field.latestLine': 'الخط الأحدث',
  'runtime.dockerfile.heading': 'أفضل ممارسة لملف Dockerfile لـ',
  'runtime.dockerfile.rebuilt': 'أُعيد بناؤها ',
  'runtime.dockerfile.notePre': 'هذا الملف Dockerfile مثبّت على خط',
  'runtime.dockerfile.notePost':
    '. للاطّلاع على شرح سطرًا بسطر وعلى متغيّرات المنظومات (npm/Yarn، pip/uv/Poetry، Maven/Gradle)، راجع دليل',
  'runtime.dockerfile.guideSuffix': '.',
  'runtime.guide.buildNode': 'ابنِ تطبيق Node',
  'runtime.guide.buildPython': 'ابنِ تطبيق Python',
  'runtime.guide.buildGoRust': 'ابنِ ملفًا تنفيذيًا بـ Go أو Rust',
  'runtime.guide.buildJava': 'ابنِ تطبيق Java',
  'runtime.guide.buildDotnet': 'ابنِ تطبيق ‎.NET‎',
  'runtime.guide.buildImages': 'ابنِ صورًا مُحصّنة',
} as const;

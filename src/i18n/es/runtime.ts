// Runtime (base image) pages.
export default {
  // Específico del entorno de ejecución
  'runtime.base.heading': 'Úsala como imagen base',
  'runtime.base.intro':
    'Refiérela en la línea FROM de tu Dockerfile. Compilada para amd64 y arm64, y funciona con el sistema de archivos raíz de solo lectura.',
  'runtime.base.orPull': 'O descárgala directamente',
  'runtime.field.versionLine': 'Línea de versión',
  'runtime.field.latestLine': 'Línea más reciente',
  'runtime.dockerfile.heading': 'Dockerfile recomendado para',
  'runtime.dockerfile.rebuilt': 'reconstruida ',
  'runtime.dockerfile.notePre': 'Este Dockerfile está fijado a la línea',
  'runtime.dockerfile.notePost':
    '. Para el recorrido línea por línea y las variantes de ecosistema (npm/Yarn, pip/uv/Poetry, Maven/Gradle), consulta la guía',
  'runtime.dockerfile.guideSuffix': '.',
  'runtime.guide.buildNode': 'Crear una app de Node',
  'runtime.guide.buildPython': 'Crear una app de Python',
  'runtime.guide.buildGoRust': 'Crear un binario de Go o Rust',
  'runtime.guide.buildJava': 'Crear una app de Java',
  'runtime.guide.buildDotnet': 'Crear una app de .NET',
  'runtime.guide.buildImages': 'Crear imágenes reforzadas',
} as const;

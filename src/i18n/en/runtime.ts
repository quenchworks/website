// Runtime (base image) pages.
export default {
  // Runtime-specific
  'runtime.base.heading': 'Use it as a base image',
  'runtime.base.intro':
    'Reference it in the FROM line of your Dockerfile. Built for amd64 and arm64, and works with a read-only root filesystem.',
  'runtime.base.orPull': 'Or pull it directly',
  'runtime.field.versionLine': 'Version line',
  'runtime.field.latestLine': 'Latest line',
  'runtime.dockerfile.heading': 'Best-practice Dockerfile for',
  'runtime.dockerfile.rebuilt': 'rebuilt ',
  'runtime.dockerfile.notePre': 'This Dockerfile is pinned to the',
  'runtime.dockerfile.notePost':
    'line. For the line-by-line walkthrough and ecosystem variants (npm/Yarn, pip/uv/Poetry, Maven/Gradle), see the',
  'runtime.dockerfile.guideSuffix': 'guide.',
  'runtime.guide.buildNode': 'Build a Node app',
  'runtime.guide.buildPython': 'Build a Python app',
  'runtime.guide.buildGoRust': 'Build a Go or Rust binary',
  'runtime.guide.buildJava': 'Build a Java app',
  'runtime.guide.buildDotnet': 'Build a .NET app',
  'runtime.guide.buildImages': 'Build hardened images',
} as const;

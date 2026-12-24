import { defineEcConfig } from 'astro-expressive-code';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { pluginFileIcons } from '@xt0rted/expressive-code-file-icons';

// Code blocks stay dark in both page themes (a terminal surface), set on the
// Hejaz Survey Plate's Black Iris so they sit inside the plate system.
// Mirrors the night tokens in src/styles/global.css.
const INK = '#241c2b';
const GRAPHITE = '#2b2233';
const LINE = '#4b3f58';
const MONO = '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, monospace';

export default defineEcConfig({
  themes: ['vesper'],
  // Keep the dark code chrome regardless of the page theme.
  useDarkModeMediaQuery: false,
  styleOverrides: {
    borderRadius: '0',
    borderColor: LINE,
    codeBackground: GRAPHITE,
    uiFontFamily: MONO,
    codeFontFamily: MONO,
    frames: {
      editorBackground: GRAPHITE,
      editorActiveTabBackground: GRAPHITE,
      editorActiveTabIndicatorBottomColor: 'transparent',
      editorActiveTabIndicatorTopColor: 'transparent',
      editorTabBarBackground: INK,
      editorTabBarBorderBottomColor: LINE,
      terminalBackground: GRAPHITE,
      terminalTitlebarBackground: INK,
      terminalTitlebarBorderBottomColor: LINE,
      frameBoxShadowCssValue: 'none',
    },
  },
  plugins: [
    pluginLineNumbers(),
    pluginCollapsibleSections(),
    pluginFileIcons({
      iconClass: 'size-4',
      titleClass: 'flex items-center gap-2',
    }),
  ],
  // A command needs no line numbers and no window with three round dots around it.
  defaultProps: {
    wrap: true, // no command is cut off at the edge
    overridesByLang: {
      ...Object.fromEntries(['sh', 'bash', 'console', 'powershell'].map((l) => [l, { showLineNumbers: false, frame: 'none' }])),
      text: { showLineNumbers: false },
    },
  },
});

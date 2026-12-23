// Advisory text as plain paragraphs: the scan and OSV both hand over markdown, often cut off part-way.
/** @param {string} md @param {number} [max] */
export function plain(md, max = 900) {
  const cut = /(…|\.\.\.)\s*$/.test(md);
  const paras = md
    .replace(/\r/g, '')
    .replace(/^ {0,3}(```|~~~)[\s\S]*?(^ {0,3}\1.*$|$(?![\s\S]))/gm, '\n') // code blocks, also one the cut left open
    .replace(/<!--[\s\S]*?(-->|$)/g, ' ')
    .replace(/<\/?(?:br|p|div|a|img|details|summary|b|i|em|strong|code|pre|ul|ol|li|h[1-6]|table|thead|tbody|tr|td|th|sup|sub|span|hr)(?:\s[^>]*)?\/?>/gi, ' ')
    .replace(/^ {0,3}#{1,6}(?:\s.*|…)?$/gm, '\n')
    .replace(/^ {0,3}(?:\|.*|[-=*_]{3,}\s*)$/gm, '\n')
    .replace(/!?\[([^\]\n]*)\]\((?:[^()\s]|\([^()\s]*\))*(?:\)|…?$)/g, '$1')
    .replace(/\*\*|`+/g, '')
    .replace(/\\([_*[\]#<>])/g, '$1')
    .split(/\n\s*\n/)
    .map((p) => p.trim().split(/\n(?=\s*(?:[-*+]|\d+[.)])\s)/).map((x) => x.replace(/\s+/g, ' ').trim().replace(/^[*+] /, '- ')).join('\n'))
    .filter(Boolean);
  const text = paras.join('\n\n');
  if (!cut && text.length <= max && !text.endsWith(':')) return text;
  const head = text.slice(0, max);
  const end = Math.max(...[...head.matchAll(/[.!?](?=\s|$)/g)].map((m) => m.index).filter((i) => !/(\be\.g|\bi\.e|\bvs|\.\.)$/.test(head.slice(0, i))), -1);
  return end > Math.min(80, head.length * 0.4) ? head.slice(0, end + 1) : `${head.replace(/[\s….:]+$/, '').replace(/\s\S*$/, '')}…`;
}

if (process.argv?.[1]?.endsWith('plain.mjs')) {
  const { deepStrictEqual: eq } = await import('node:assert');
  eq(plain('### Summary\n\nSets `__proto__` in\nsnake_case. **Bad**\n\n###…'), 'Sets __proto__ in snake_case.');
  eq(plain('Versions <4.7.9 and `<script>` tags.\n\n- one\n- two'), 'Versions <4.7.9 and <script> tags.\n\n- one\n- two');
  eq(plain('See [the issue](https://x.y/a(b)c) now.\n```js\nx()'), 'See the issue now.');
  eq(plain(`${'A long enough first sentence. '.repeat(4)}Then a [cut](https://x.y/iss…`), 'A long enough first sentence. '.repeat(4).trim());
  console.log('plain: ok');
}

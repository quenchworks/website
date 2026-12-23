// The catalog as terrain: one hill per category, as high as its chart count, one contour line per five charts, drawn by one
// fragment shader. Raw WebGL2: a full-screen triangle needs no library. It draws when something changes (first
// view, resize, theme, the hill under the pointer) and is idle otherwise.
export interface Hill { x: number; y: number; n: number }

const MAX = 12;
const FRAG = `#version 300 es
precision highp float;
uniform vec2 size; uniform float dpr, grow, rtl; uniform vec3 hills[${MAX}]; uniform float lit[${MAX}];
uniform vec3 line, heavy, route, sheet, stock;
out vec4 o;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y);
}
vec2 bend(vec2 p) {
  return .1 * vec2(noise(p * 3.1), noise(p * 3.1 + 7.)) + .025 * vec2(noise(p * 11.), noise(p * 11. + 3.));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, size.y - gl_FragCoord.y) / size.y;
  float w = size.x / size.y;
  if (rtl > .5) p.x = w - p.x;
  float sum = 1., hot = 0., top = 0.;
  for (int i = 0; i < ${MAX}; i++) {
    vec3 c = hills[i]; if (c.z <= 0.) continue;
    vec2 at = vec2(c.x * w, c.y);
    // the ground bends the slopes but never moves the summit from under its label
    vec2 d = p - at + bend(p) - bend(at);
    float s = sqrt(c.z / 120.), r = .11 + .11 * s;
    float g = c.z / 120. * exp(-pow(length(d) / r, 1.35));
    // a soft maximum: two hills meet in a saddle instead of adding up to a third
    sum += exp(30. * g * grow) - 1.;
    if (g > top) { top = g; hot = lit[i] * smoothstep(.01, .03, g); } // a contour belongs to the hill it is highest on
  }
  float h = log(sum) / 30. + .02 * noise(p * 2.3 + 4.);
  float level = h * 24. + .5,  f = fwidth(level);
  float k = abs(fract(level - .5) - .5) / f;            // px from the nearest contour
  float index = step(abs(mod(floor(level + .5), 5.)), .5); // every fifth line is drawn heavier, as on a survey sheet
  float ink = 1. - smoothstep(.35 * dpr, .35 * dpr + 1.1, k - index * .45 * dpr);
  vec3 ground = mix(stock, sheet, smoothstep(.0, .5, h));
  vec3 pen = mix(mix(line, heavy, index * .55), route, hot);
  o = vec4(mix(ground, pen, ink * mix(.85, 1., index)), 1.);
}`;

export function drawRelief(canvas: HTMLCanvasElement, hills: Hill[]) {
  const gl = canvas.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
  if (!gl) return;
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){ vec2 p = vec2(gl_VertexID & 1, gl_VertexID >> 1) * 4. - 1.; gl_Position = vec4(p, 0, 1); }'], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  gl.uniform3fv(u('hills'), hills.slice(0, MAX).flatMap((h) => [h.x, h.y, h.n]));
  gl.uniform1f(u('rtl'), document.documentElement.dir === 'rtl' ? 1 : 0);

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const lit = new Float32Array(MAX), want = new Float32Array(MAX);
  let grow = still.matches ? 1 : 0, start = 0, raf = 0;

  const colours = () => {
    for (const [name, v] of [['line', 'line'], ['heavy', 'ash'], ['route', 'route'], ['sheet', 'graphite'], ['stock', 'ink']]) {
      canvas.style.color = `var(--qw-${v})`;
      gl.uniform3fv(u(name), (getComputedStyle(canvas).color.match(/[\d.]+/g) ?? []).slice(0, 3).map((x) => Number(x) / 255));
    }
  };
  const frame = (now: number) => {
    raf = 0;
    start ||= now;
    const x = still.matches ? 1 : Math.min((now - start) / 1600, 1);
    grow = 1 - (1 - x) ** 4;
    let moving = x < 1;
    for (let i = 0; i < MAX; i++) {
      const d = want[i] - lit[i];
      lit[i] = Math.abs(d) < 0.01 || still.matches ? want[i] : lit[i] + d * 0.2;
      moving ||= lit[i] !== want[i];
    }
    gl.uniform1f(u('grow'), grow);
    gl.uniform1fv(u('lit'), lit);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (moving) redraw();
  };
  const redraw = () => { if (start !== 0 || seen) raf ||= requestAnimationFrame(frame); };
  let seen = still.matches; // nothing to watch: the finished map is there from the start

  new ResizeObserver(() => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(canvas.clientWidth * dpr); canvas.height = Math.round(canvas.clientHeight * dpr);
    if (!canvas.width) return;
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u('size'), canvas.width, canvas.height); gl.uniform1f(u('dpr'), dpr);
    redraw();
  }).observe(canvas);
  const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen = true; io.disconnect(); redraw(); } }, { threshold: 0.25 });
  io.observe(canvas);
  colours();
  const recolour = () => { colours(); redraw(); };
  new MutationObserver(recolour).observe(document.documentElement, { attributes: true, attributeFilter: ['class', 'data-theme', 'style'] });
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', recolour);

  return (i: number) => { want.fill(0); if (i >= 0) want[i] = 1; redraw(); };
}

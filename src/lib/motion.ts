// Small motion helpers. Every one retargets from what is on screen, so a second click never waits or jumps.
export const still = matchMedia('(prefers-reduced-motion: reduce)');
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';

/** One highlight that slides (position and size) to whichever child of `group` matches `selector`. */
export function slideHighlight(group: HTMLElement, selector: string) {
  const ink = document.createElement('span');
  ink.className = 'ink';
  ink.ariaHidden = 'true';
  group.prepend(ink);
  group.dataset.ink = '';
  let shown = false;
  const place = (jump: boolean) => {
    const el = group.querySelector<HTMLElement>(`:scope > ${selector}`);
    ink.style.opacity = el ? '1' : '0';
    if (el) {
      if (jump || !shown) ink.style.transition = 'none';
      ink.style.width = `${el.offsetWidth}px`;
      ink.style.height = `${el.offsetHeight}px`;
      ink.style.translate = `${el.offsetLeft}px ${el.offsetTop}px`;
      void ink.offsetWidth; // commit before the transition comes back
      ink.style.transition = '';
    }
    shown = !!el;
  };
  new MutationObserver(() => place(false)).observe(group, { subtree: true, attributeFilter: ['aria-pressed', 'aria-selected'] });
  const resized = new ResizeObserver(() => place(true));
  for (const el of [group, ...group.children]) if (el !== ink) resized.observe(el);
}

/** Where each row is now, mid-move included. */
export const rowTops = (rows: Iterable<Element> = []) =>
  new Map([...rows].filter((row) => row.getClientRects().length).map((row) => [row.id, row.getBoundingClientRect().top]));

/** Rows that stay travel from where they were; rows that are new fade in. */
export function moveRows(list: Iterable<Element>, from: Map<string, number>) {
  if (still.matches) return;
  const rows = [...list].filter((row) => row.getClientRects().length).map((row) => ({ row, was: from.get(row.id), now: row.getBoundingClientRect().top }));
  for (const { row, was, now } of rows) {
    if (now > innerHeight && (was ?? now) > innerHeight) continue; // nobody would see it
    if (was === undefined) row.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
    else if (Math.abs(was - now) > 1) {
      // opaque while it travels, so crossing rows do not print over each other
      const backgroundColor = 'var(--color-ink)';
      row.animate([{ translate: `0 ${was - now}px`, backgroundColor }, { translate: '0 0', backgroundColor }], { duration: 320, easing: EASE });
    }
  }
}

/** Counts to a new value from the one on screen; `draw` gets each whole number. */
export function counter(draw: (n: number) => void) {
  let shown = 0;
  let raf = 0;
  return (to: number, from = shown) => {
    cancelAnimationFrame(raf);
    const start = performance.now();
    const step = (now: number) => {
      const x = still.matches || from === to ? 1 : Math.min(Math.max(now - start, 0) / 320, 1);
      shown = Math.round(from + (to - from) * (1 - (1 - x) ** 3));
      draw(shown);
      if (x < 1) raf = requestAnimationFrame(step);
    };
    step(start);
  };
}

/** The hero's one stamp leans up to 8px toward a nearby mouse (the search field is 12px away). */
export function lean(button: HTMLElement) {
  const mouse = matchMedia('(hover: hover) and (pointer: fine) and (min-width: 64rem) and (prefers-reduced-motion: no-preference)');
  const REACH = 90;
  const MAX = 8;
  const set = (x: number, y: number) => {
    button.style.setProperty('--lean-x', `${x}px`);
    button.style.setProperty('--lean-y', `${y}px`);
  };
  const area = button.closest('section') ?? button;
  area.addEventListener('pointermove', (e) => {
    const parent = button.offsetParent;
    if (!mouse.matches || e.pointerType !== 'mouse' || !parent) return set(0, 0);
    // offsets ignore the lean itself, so the target never chases its own movement
    const box = parent.getBoundingClientRect();
    const dx = e.clientX - (box.left + parent.clientLeft + button.offsetLeft + button.offsetWidth / 2);
    const dy = e.clientY - (box.top + parent.clientTop + button.offsetTop + button.offsetHeight / 2);
    const rx = button.offsetWidth / 2 + REACH;
    const ry = button.offsetHeight / 2 + REACH;
    const far = Math.hypot(dx / rx, dy / ry);
    if (far >= 1) return set(0, 0);
    const pull = MAX * Math.sin(Math.PI * far); // nothing at the centre, nothing at the edge
    const d = Math.hypot(dx, dy) || 1;
    set((dx / d) * pull, (dy / d) * pull);
  });
  area.addEventListener('pointerleave', () => set(0, 0));
}

/** A line that takes the place of a list: it rises in, after `delay` when the list folds away first. */
export function riseIn(el: Element, delay = 0) {
  if (!still.matches) el.animate([{ opacity: 0, translate: '0 8px' }, { opacity: 1, translate: '0 0' }], { duration: 220, delay, easing: EASE, fill: 'backwards' });
}

/** Folds an emptied list shut, then `done`. Cancelling it puts the list back as it was. */
export function foldAway(list: HTMLElement, done: () => void) {
  const fold = list.animate(
    [{ height: `${list.offsetHeight}px`, opacity: 1, overflow: 'clip' }, { height: '0px', opacity: 0, overflow: 'clip' }],
    { duration: still.matches ? 0 : 200, easing: 'ease-out' },
  );
  fold.onfinish = done;
  return fold;
}

/** The end of an inner list gives a little under the wheel and springs back. The wheel is never held up.
    Phones and Macs already do this themselves. */
export function elastic(list: HTMLElement) {
  if (/Mac|iP/.test(navigator.platform)) return;
  const MAX = 18;
  let pushed = 0;
  let release = 0;
  const draw = (px: number) => {
    list.style.translate = px ? `0 ${px}px` : '';
    // what is pushed past the box stays hidden, so it never prints over the header above
    list.style.clipPath = px ? `inset(${Math.max(-px, 0)}px 0 ${Math.max(px, 0)}px)` : '';
  };
  list.addEventListener('wheel', (e) => {
    const room = list.scrollHeight - list.clientHeight;
    const past = e.deltaY < 0 ? list.scrollTop <= 0 : list.scrollTop >= room - 1;
    if (still.matches || room < 1 || !past || !e.deltaY || e.ctrlKey) return;
    pushed -= e.deltaMode ? e.deltaY * 16 : e.deltaY;
    draw(Math.sign(pushed) * MAX * (1 - Math.exp(-Math.abs(pushed) / 240))); // the further, the harder
    clearTimeout(release);
    release = window.setTimeout(() => { pushed = 0; draw(0); }, 90);
  }, { passive: true });
}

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
export const rowTops = (list: Element | null | undefined) =>
  new Map([...(list?.children ?? [])].map((row) => [row.id, row.getBoundingClientRect().top]));

/** Rows that stay travel from where they were; rows that are new fade in. */
export function moveRows(list: Element, from: Map<string, number>) {
  if (still.matches) return;
  const rows = [...list.children].map((row) => ({ row, was: from.get(row.id), now: row.getBoundingClientRect().top }));
  for (const { row, was, now } of rows) {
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
      const x = still.matches ? 1 : Math.min(Math.max(now - start, 0) / 320, 1);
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

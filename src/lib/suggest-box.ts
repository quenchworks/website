// The suggestions under a search field, used by the home page and the catalog. An ARIA 1.2 combobox: the field keeps
// the focus, aria-activedescendant points at the highlighted option, and every option is a real link to an app's page.
// The index is the build-time file /suggest/<lang>.json, loaded when somebody first uses the field.
import { rankSuggestions, suggestName, SUGGEST_MIN, type SuggestKind, type SuggestRow } from '../data/suggest';
import { esc } from './catalog-row';

/** `cfg` carries data-suggest, data-image-base, data-chart-base, data-type-images and data-type-charts. */
export function attachSuggest(input: HTMLInputElement, cfg: HTMLElement, here: SuggestKind): () => void {
  const box = document.getElementById(input.getAttribute('aria-controls') ?? '');
  const url = cfg.dataset.suggest;
  if (!box || !url) return () => {};
  const base = [cfg.dataset.imageBase ?? '/images', cfg.dataset.chartBase ?? '/charts'];
  const label = [cfg.dataset.typeImages ?? 'Images', cfg.dataset.typeCharts ?? 'Charts'];

  let index: Promise<SuggestRow[]> | undefined;
  let active = -1;
  // without the index there are no suggestions, and the search itself still works
  const load = () =>
    (index ??= fetch(url).then((r) => (r.ok ? r.json() : [])).catch(() => []));
  const options = () => [...box.querySelectorAll<HTMLAnchorElement>('[role="option"]')];
  const isOpen = () => !box.classList.contains('hidden');
  const query = () => input.value.trim().toLowerCase();


  function close() {
    active = -1;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
    box!.classList.add('hidden');
    box!.replaceChildren();
  }
  function mark() {
    options().forEach((el, i) => {
      el.setAttribute('aria-selected', String(i === active));
      if (i === active) el.scrollIntoView({ block: 'nearest' });
    });
    const id = options()[active]?.id;
    if (id) input.setAttribute('aria-activedescendant', id);
    else input.removeAttribute('aria-activedescendant');
  }
  async function open() {
    const q = query();
    if (q.length < SUGGEST_MIN) return close();
    const rows = rankSuggestions(await load(), q, here);
    if (query() !== q) return; // another key came in between, and that call renders
    input.dataset.hits = String(rows.length); // outlives the list, which Enter and blur empty before a submit
    if (!rows.length) return close();
    box!.innerHTML = rows
      .map(
        (r, i) => `<a id="${input.id}-opt-${i}" role="option" aria-selected="false" tabindex="-1" href="${esc(base[r[0]])}/${esc(r[1])}"
          class="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 border-b border-line px-3 py-2.5 last:border-0 hover:bg-ink aria-selected:bg-route aria-selected:text-on-route aria-selected:*:text-on-route">
          <span class="truncate text-sm font-semibold text-paper">${esc(suggestName(r))}</span>
          <span class="text-xs text-ash">${esc(label[r[0]])}</span>
          <span class="col-span-2 truncate text-xs text-ash">${esc(r[3])} · ${esc(r[4])}</span>
        </a>`,
      )
      .join('');
    box!.classList.remove('hidden');
    input.setAttribute('aria-expanded', 'true');
    active = -1;
    mark();
  }

  input.addEventListener('focus', () => void load());
  input.addEventListener('input', () => { delete input.dataset.hits; void open(); });
  input.addEventListener('blur', close);
  box.addEventListener('mousedown', (e) => e.preventDefault()); // keep the focus, or blur closes it before the click
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      if (!isOpen()) return e.key === 'ArrowDown' ? void open() : undefined;
      e.preventDefault();
      const n = options().length;
      active = e.key === 'ArrowDown' ? (active + 1) % n : (active <= 0 ? n : active) - 1;
      mark();
    } else if (e.key === 'Enter') {
      const pick = isOpen() ? options()[active] : undefined;
      if (pick) {
        e.preventDefault();
        location.href = pick.href;
      } else close();
    } else if (e.key === 'Escape' && isOpen()) {
      // with nothing to close, Escape keeps its own meaning: clear the field
      e.preventDefault();
      e.stopPropagation();
      close();
    }
  });
  return close;
}

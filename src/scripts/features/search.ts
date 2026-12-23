import { $ } from '../core/dom';
import { SITE } from '@/config/site';
import { SEARCH_INDEX } from '@/data/search-index';
import { normalize } from '@/lib/text';

const MIN_CHARS = 2;
const MAX_RESULTS = 6;

/**
 * Buscador del hero: combobox accesible con sugerencias del contenido de la página.
 * Intro sin sugerencia elegida envía el formulario a la búsqueda de picuco.com.
 */
export function initSearch(): void {
  const form = $<HTMLFormElement>('#busca');
  const input = $<HTMLInputElement>('#q');
  const list = $<HTMLUListElement>('#suge');
  if (!form || !input || !list) return;

  const index = SEARCH_INDEX.map((entry) => ({ ...entry, key: normalize(entry.label) }));
  let selected = -1;

  const close = () => {
    list.hidden = true;
    selected = -1;
    input.setAttribute('aria-expanded', 'false');
    input.removeAttribute('aria-activedescendant');
  };

  const highlight = () => {
    [...list.children].forEach((opt, i) =>
      opt.setAttribute('aria-selected', String(i === selected)),
    );
    if (selected < 0) {
      input.removeAttribute('aria-activedescendant');
      return;
    }
    input.setAttribute('aria-activedescendant', `sg${selected}`);
    list.children[selected]?.scrollIntoView({ block: 'nearest' });
  };

  const render = (results: typeof index) => {
    list.replaceChildren(
      ...results.map((r, i) => {
        const li = document.createElement('li');
        li.id = `sg${i}`;
        li.setAttribute('role', 'option');
        li.setAttribute('aria-selected', 'false');
        const a = document.createElement('a');
        a.href = SITE.catalogBase + r.path;
        a.target = '_blank';
        a.rel = 'noopener';
        a.tabIndex = -1;
        const group = document.createElement('span');
        group.textContent = r.group;
        a.append(r.label, group);
        li.append(a);
        return li;
      }),
    );
  };

  const update = () => {
    const q = normalize(input.value.trim());
    if (q.length < MIN_CHARS) return close();
    const results = index
      .filter((x) => x.key.includes(q))
      .sort((a, b) => Number(b.key.startsWith(q)) - Number(a.key.startsWith(q)))
      .slice(0, MAX_RESULTS);
    if (!results.length) return close();
    selected = -1;
    render(results);
    list.hidden = false;
    input.setAttribute('aria-expanded', 'true');
  };

  input.addEventListener('input', update);
  input.addEventListener('focus', update);
  input.addEventListener('keydown', (e) => {
    if (list.hidden) return;
    const n = list.children.length;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      selected = e.key === 'ArrowDown' ? (selected + 1) % n : (selected <= 0 ? n : selected) - 1;
      highlight();
    } else if (e.key === 'Enter' && selected >= 0) {
      e.preventDefault();
      list.children[selected]?.querySelector('a')?.click();
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      close();
    }
  });

  document.addEventListener('pointerdown', (e) => {
    if (e.target instanceof Element && !e.target.closest('#busca')) close();
  });
  form.addEventListener('focusout', (e) => {
    if (e.relatedTarget instanceof Element && !e.relatedTarget.closest('#busca')) close();
  });
}

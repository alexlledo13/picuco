import { $, $$ } from '../core/dom';
import { FINE_POINTER } from '../core/env';

/**
 * Tipos de experiencia: pestañas accesibles (flechas, Inicio y Fin), una marca que
 * se desliza bajo la pestaña activa y una foto que cambia con la familia o con la
 * actividad bajo el cursor. Cada foto nueva sube sobre la anterior (ver CSS).
 */
const RISE_MS = 900;

export function initFamilies(): void {
  const tablist = $('.fam-tabs');
  const figure = $('.fam-foto');
  const title = $('#fam-pie-t');
  const subtitle = $('#fam-pie-s');
  const marker = $('.fam-marca');
  if (!tablist || !figure || !title || !subtitle || !marker) return;

  const tabs = $$<HTMLButtonElement>('[role="tab"]', tablist);
  const photos = new Map(
    $$<HTMLImageElement>('img[data-foto]', figure).map((img) => [img.dataset['foto'], img]),
  );
  let current = $<HTMLImageElement>('img.on', figure)?.dataset['foto'];
  let layer = 1;
  let cleanup: ReturnType<typeof setTimeout> | undefined;
  let activeTab = tabs.find((t) => t.classList.contains('on')) ?? tabs[0];

  /** Sube una foto sobre las demás y retira las de debajo cuando ha terminado. */
  const showPhoto = (key: string | undefined) => {
    const img = key ? photos.get(key) : undefined;
    if (!img || key === current) return;
    current = key;
    img.style.zIndex = String(++layer);
    img.classList.remove('on');
    void img.offsetWidth; // reinicia la transición
    img.classList.add('on');
    clearTimeout(cleanup);
    cleanup = setTimeout(() => {
      for (const other of photos.values()) {
        if (other === img || !other.classList.contains('on')) continue;
        other.style.transition = 'none';
        other.classList.remove('on');
        void other.offsetWidth;
        other.style.transition = '';
      }
    }, RISE_MS);
  };

  const caption = (el: HTMLElement) => {
    title.textContent = el.dataset['titulo'] ?? '';
    subtitle.textContent = el.dataset['sub'] ?? '';
  };

  const placeMarker = () => {
    if (!activeTab) return;
    marker.style.setProperty('--x', `${activeTab.offsetLeft}px`);
    marker.style.setProperty('--w', `${activeTab.offsetWidth}px`);
    // La marca va pegada a la fila de su pestaña cuando las pestañas ocupan varias líneas.
    marker.style.top = `${activeTab.offsetTop + activeTab.offsetHeight - 2}px`;
    marker.style.bottom = 'auto';
  };

  const select = (tab: HTMLButtonElement, focus = false) => {
    activeTab = tab;
    for (const t of tabs) {
      const on = t === tab;
      t.classList.toggle('on', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
      if (panel) panel.hidden = !on;
    }
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    placeMarker();
    showPhoto(tab.dataset['foto']);
    caption(tab);
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const last = tabs.length - 1;
      const next =
        e.key === 'ArrowRight'
          ? (i + 1) % tabs.length
          : e.key === 'ArrowLeft'
            ? (i - 1 + tabs.length) % tabs.length
            : e.key === 'Home'
              ? 0
              : e.key === 'End'
                ? last
                : -1;
      if (next < 0) return;
      e.preventDefault();
      select(tabs[next]!, true);
    });
  });

  // Actividades con foto: la foto y la leyenda siguen a la actividad bajo el cursor o enfocada.
  const restore = () => {
    if (!activeTab) return;
    showPhoto(activeTab.dataset['foto']);
    caption(activeTab);
  };
  for (const link of $$<HTMLAnchorElement>('.fam-panel a[data-foto]')) {
    const enter = () => {
      showPhoto(link.dataset['foto']);
      caption(link);
    };
    if (FINE_POINTER) link.addEventListener('pointerenter', enter);
    link.addEventListener('focus', enter);
  }
  for (const panel of $$('.fam-panel')) {
    panel.addEventListener('pointerleave', restore);
    panel.addEventListener('focusout', (e) => {
      if (!(e.relatedTarget instanceof Node) || !panel.contains(e.relatedTarget)) restore();
    });
  }

  placeMarker();
  addEventListener('resize', placeMarker);
  // Las tipografías cambian el ancho de las pestañas al cargar.
  void document.fonts.ready.then(placeMarker);
}

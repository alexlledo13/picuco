import { $, $$ } from '../core/dom';
import { MAP_HEIGHT, MAP_REGIONS, MAP_WIDTH } from '@/data/spain-map';
import { ZONES } from '@/data/zones';

/**
 * Mapa de zonas: al pasar por una zona (en la lista o en el mapa) se resaltan su
 * región, su punto y su entrada de la lista, y aparece su nombre sobre el punto.
 */
export function initZonesMap(): void {
  const map = $('#mapa');
  const label = $('#etiqueta');
  if (!map || !label) return;

  const names = new Map(ZONES.map((z) => [z.slug, z.name]));
  const centers = new Map(MAP_REGIONS.map((r) => [r.id, r.center]));
  const targets = $$<Element>('[data-zona]', $('#zonas') ?? document);
  let current: string | null = null;

  const activate = (id: string | null) => {
    if (id === current) return;
    current = id;
    for (const el of targets) el.classList.toggle('on', el.getAttribute('data-zona') === id);
    const center = id ? centers.get(id) : undefined;
    if (!id || !center) {
      label.classList.remove('on');
      return;
    }
    label.textContent = names.get(id) ?? '';
    label.style.setProperty('--x', `${(center[0] / MAP_WIDTH) * 100}%`);
    label.style.setProperty('--y', `${(center[1] / MAP_HEIGHT) * 100}%`);
    label.classList.add('on');
  };

  for (const el of targets) {
    const id = el.getAttribute('data-zona');
    el.addEventListener('pointerenter', () => activate(id));
    el.addEventListener('pointerleave', () => activate(null));
    el.addEventListener('focus', () => activate(id));
    el.addEventListener('blur', () => activate(null));
  }
}

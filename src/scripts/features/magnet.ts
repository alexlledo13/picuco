import { $$ } from '../core/dom';
import { FINE_POINTER, REDUCED_MOTION } from '../core/env';
import type { FrameTask } from '../core/loop';
import { damp } from '../core/math';

/**
 * Botones magnéticos: se dejan atraer por el ratón y vuelven con un muelle al salir.
 * Usa la propiedad `translate`, independiente de `transform`, para no pisar otras animaciones.
 * Los .iman (la llamada principal de la noche) tiran más fuerte.
 */
const TARGETS = '.btn, .cab .plan, .abre-menu, .cierra';
const PULL = { x: 0.16, y: 0.28 };
const STRONG = { x: 0.24, y: 0.36 };

interface Item {
  el: HTMLElement;
  x: number;
  y: number;
  tx: number;
  ty: number;
}

export function initMagnet(): FrameTask | undefined {
  if (!FINE_POINTER || REDUCED_MOTION) return;

  const active = new Set<Item>();
  for (const el of $$(TARGETS)) {
    const item: Item = { el, x: 0, y: 0, tx: 0, ty: 0 };
    const pull = el.classList.contains('iman') ? STRONG : PULL;
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      // Medido sin el desplazamiento actual, para que no se realimente.
      const r = el.getBoundingClientRect();
      item.tx = (e.clientX - (r.left - item.x) - r.width / 2) * pull.x;
      item.ty = (e.clientY - (r.top - item.y) - r.height / 2) * pull.y;
      active.add(item);
    });
    el.addEventListener('pointerleave', () => {
      item.tx = item.ty = 0;
    });
  }

  return ({ dt }) => {
    const k = damp(10, dt);
    for (const item of active) {
      item.x += (item.tx - item.x) * k;
      item.y += (item.ty - item.y) * k;
      if (!item.tx && !item.ty && Math.abs(item.x) + Math.abs(item.y) < 0.05) {
        item.el.style.translate = '';
        active.delete(item);
        continue;
      }
      item.el.style.translate = `${item.x.toFixed(2)}px ${item.y.toFixed(2)}px`;
    }
  };
}

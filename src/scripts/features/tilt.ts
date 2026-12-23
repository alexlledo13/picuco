import { $$ } from '../core/dom';
import { FINE_POINTER, REDUCED_MOTION } from '../core/env';
import type { FrameTask } from '../core/loop';
import { damp } from '../core/math';

/**
 * Fotos y tarjetas que miran al cursor: se inclinan levemente en 3D y la foto de
 * dentro se desplaza en sentido contrario, como una ventana con profundidad.
 * Las variables --tx/--ty (de -1 a 1) quedan disponibles para el CSS.
 */

/** Se inclinan y desplazan su foto. */
const TILT = '.dest .f, .pl, .tres .f, .gr .f, .gl .f, .fila a';
/** Solo desplazan su foto (el contenedor ya tiene su propio movimiento). */
const SHIFT = '.via .f, .mom';

const MAX_DEG_X = 4;
const MAX_DEG_Y = 6;

interface Item {
  el: HTMLElement;
  tilt: boolean;
  x: number;
  y: number;
  tx: number;
  ty: number;
}

export function initTilt(): FrameTask | undefined {
  if (!FINE_POINTER || REDUCED_MOTION) return;

  const active = new Set<Item>();
  const bind = (el: HTMLElement, tilt: boolean) => {
    const item: Item = { el, tilt, x: 0, y: 0, tx: 0, ty: 0 };
    el.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      item.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      item.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      active.add(item);
    });
    el.addEventListener('pointerleave', () => {
      item.tx = item.ty = 0;
    });
  };
  for (const el of $$(TILT)) bind(el, true);
  for (const el of $$(SHIFT)) bind(el, false);

  return ({ dt }) => {
    const k = damp(9, dt);
    for (const item of active) {
      item.x += (item.tx - item.x) * k;
      item.y += (item.ty - item.y) * k;
      const { el } = item;
      if (!item.tx && !item.ty && Math.abs(item.x) + Math.abs(item.y) < 0.002) {
        el.style.removeProperty('--tx');
        el.style.removeProperty('--ty');
        if (item.tilt) el.style.transform = '';
        active.delete(item);
        continue;
      }
      el.style.setProperty('--tx', item.x.toFixed(4));
      el.style.setProperty('--ty', item.y.toFixed(4));
      if (item.tilt) {
        el.style.transform = `perspective(900px) rotateX(${-item.y * MAX_DEG_X}deg) rotateY(${item.x * MAX_DEG_Y}deg)`;
      }
    }
  };
}

import { $, $$ } from '../core/dom';
import { inView, type FrameTask } from '../core/loop';
import { clamp } from '../core/math';

/** Lema «Descubre, concreta, reserva»: las letras se tiñen de naranja con el scroll. */
export function initPillars(): FrameTask | undefined {
  const lema = $('#lema');
  if (!lema) return;
  const letters = $$('i', lema);
  const SPREAD = 5;

  return ({ H }) => {
    const r = lema.getBoundingClientRect();
    if (!inView(r, H)) return;
    const p = clamp((H * 0.82 - r.top) / (r.height + H * 0.12)) * (letters.length + SPREAD);
    letters.forEach((l, i) => l.style.setProperty('--p', clamp((p - i) / SPREAD).toFixed(3)));
  };
}

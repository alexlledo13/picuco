import { $, $$ } from '../core/dom';
import { inView, type FrameTask } from '../core/loop';
import { clamp } from '../core/math';
import { pointer } from '../core/pointer';

/**
 * Noche: la misma cima en penumbra y una linterna que sigue al puntero.
 * Sin puntero (táctil), la linterna se mueve sola.
 */
export function initNight(): FrameTask | undefined {
  const scene = $('#esc-noche');
  const title = $('#h2n');
  const light = $('#luz');
  if (!scene || !title || !light) return;
  const layers = $$('.capa', scene).map((el) => ({ el, depth: Number(el.dataset['prof'] ?? 0) }));

  return ({ t, W, H, nx }) => {
    const r = scene.getBoundingClientRect();
    if (!inView(r, H)) return;
    const p = clamp(1 - r.top / H);
    title.style.transform = `translate(${-nx * 14}px, ${(1 - p) * H * 0.5}px)`;
    for (const { el, depth } of layers) {
      el.style.transform = `translate(${-nx * depth * 1.6}px, ${(1 - p) * H * 0.12}px) scale(1.03)`;
    }

    const b = light.getBoundingClientRect();
    let lx = pointer.sx;
    let ly = pointer.sy;
    if (!pointer.alive) {
      lx = W * (0.55 + 0.3 * Math.sin(t / 2300));
      ly = r.top + r.height * (0.52 + 0.09 * Math.cos(t / 1700));
    }
    light.style.setProperty('--fx', `${((lx - b.left) / b.width) * 100}%`);
    light.style.setProperty('--fy', `${((ly - b.top) / b.height) * 100}%`);
  };
}

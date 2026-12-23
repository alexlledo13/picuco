import { $ } from '../core/dom';
import { clamp, lerp } from '../core/math';

/** La tarjeta regalo se inclina y refleja la luz según el puntero. */
export function initGiftCard(): void {
  const table = $('#mesa');
  const card = $('#tarjeta');
  if (!table || !card) return;
  table.addEventListener('pointermove', (e) => {
    const r = table.getBoundingClientRect();
    const x = clamp((e.clientX - r.left) / r.width);
    const y = clamp((e.clientY - r.top) / r.height);
    card.style.setProperty('--ry', `${lerp(-24, 24, x)}deg`);
    card.style.setProperty('--rx', `${lerp(16, -16, y)}deg`);
    card.style.setProperty('--lx', `${x * 100}%`);
    card.style.setProperty('--ly', `${y * 100}%`);
  });
}

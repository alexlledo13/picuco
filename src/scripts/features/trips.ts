import { $$ } from '../core/dom';
import { isMobile, REDUCED_MOTION } from '../core/env';
import { type FrameTask } from '../core/loop';
import { clamp } from '../core/math';

/** Viajes: tarjetas sticky apiladas; la de abajo encoge cuando la siguiente la cubre. */
export function initTrips(): { frame: FrameTask; measure: () => void } | undefined {
  const cards = $$('.via');
  if (!cards.length) return;

  // Si alguna no cabe entera en pantalla, se desactiva el apilado.
  const measure = () => {
    const room = innerHeight - (isMobile() ? 80 : 100);
    const tooTall = cards.some((c) => c.offsetHeight > room);
    for (const c of cards) c.style.position = tooTall ? 'relative' : '';
  };

  const frame: FrameTask = ({ H }) => {
    if (REDUCED_MOTION) return;
    cards.forEach((card, i) => {
      const next = cards[i + 1];
      if (!next) return;
      const top = next.getBoundingClientRect().top;
      card.style.transform = top < H ? `scale(${1 - 0.05 * clamp((H - top) / (H * 0.85))})` : '';
    });
  };

  return { frame, measure };
}

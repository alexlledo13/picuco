import { $ } from '../core/dom';
import { REDUCED_MOTION } from '../core/env';

/** Tira horizontal arrastrable con ratón, con inercia al soltar. En táctil, scroll nativo. */
export function initDragStrip(): void {
  const strip = $('#tira');
  if (!strip) return;
  let dragging = false;
  let startX = 0;
  let startScroll = 0;
  let lastX = 0;
  let velocity = 0;

  strip.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button) return;
    dragging = true;
    startX = lastX = e.clientX;
    startScroll = strip.scrollLeft;
    velocity = 0;
  });

  addEventListener('pointermove', (e) => {
    if (!dragging) return;
    // Por encima de 5 px es un arrastre: se anulan los clics en las tarjetas.
    if (Math.abs(e.clientX - startX) > 5) strip.classList.add('tira-on');
    strip.scrollLeft = startScroll - (e.clientX - startX);
    velocity = lastX - e.clientX;
    lastX = e.clientX;
  });

  addEventListener('pointerup', () => {
    if (!dragging) return;
    dragging = false;
    setTimeout(() => strip.classList.remove('tira-on'), 30);
    if (REDUCED_MOTION) return;
    const glide = () => {
      if (dragging || Math.abs(velocity) < 0.4) return;
      strip.scrollLeft += velocity;
      velocity *= 0.94;
      requestAnimationFrame(glide);
    };
    glide();
  });
}

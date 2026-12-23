import { FINE_POINTER, REDUCED_MOTION } from './env';
import { clamp, damp } from './math';
import { isScrollLocked } from './scroll-lock';

/**
 * Scroll suave solo con rueda de ratón; en táctil se usa el nativo.
 * La animación avanza en el bucle principal (stepSmoothScroll).
 */
let target = scrollY;
let current = scrollY;
let moving = false;

const maxScroll = () => document.documentElement.scrollHeight - innerHeight;

/** Desplaza la página hasta y (animado salvo con movimiento reducido). */
export function scrollToY(y: number): void {
  const dest = clamp(y, 0, maxScroll());
  if (REDUCED_MOTION) {
    scrollTo(0, dest);
    return;
  }
  current = scrollY;
  target = dest;
  moving = true;
}

export function stopSmoothScroll(): void {
  moving = false;
}

export function initSmoothScroll(): void {
  if (FINE_POINTER && !REDUCED_MOTION) {
    addEventListener(
      'wheel',
      (e) => {
        if (
          e.ctrlKey ||
          e.defaultPrevented ||
          isScrollLocked() ||
          Math.abs(e.deltaX) > Math.abs(e.deltaY)
        )
          return;
        e.preventDefault();
        if (!moving) current = target = scrollY;
        const unit = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerHeight : 1;
        target = clamp(target + e.deltaY * unit, 0, maxScroll());
        moving = true;
      },
      { passive: false },
    );
  }
  // Cualquier interacción manual cancela la animación en curso.
  for (const type of ['touchstart', 'keydown', 'pointerdown'] as const) {
    addEventListener(type, stopSmoothScroll, { passive: true });
  }
}

export function stepSmoothScroll(dt: number): void {
  if (!moving) return;
  current += (target - current) * damp(7.5, dt);
  if (Math.abs(target - current) < 0.6) {
    current = target;
    moving = false;
  }
  scrollTo(0, current);
}

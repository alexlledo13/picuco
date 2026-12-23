import { damp } from './math';

/**
 * Posición del puntero (ratón o lápiz; el táctil se ignora).
 * `x`/`y` es la posición real; `sx`/`sy`, la suavizada para efectos de parallax.
 */
export const pointer = {
  x: innerWidth * 0.66,
  y: innerHeight * 0.42,
  sx: innerWidth * 0.66,
  sy: innerHeight * 0.42,
  /** Ya se ha movido alguna vez (si no, los efectos usan una animación automática). */
  alive: false,
};

export function initPointer(): void {
  addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerType === 'touch') return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.alive = true;
    },
    { passive: true },
  );
}

export function stepPointer(dt: number): void {
  const k = damp(5, dt);
  pointer.sx += (pointer.x - pointer.sx) * k;
  pointer.sy += (pointer.y - pointer.sy) * k;
}

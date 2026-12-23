import { isMobile } from './env';

type Measure = () => void;

const measures: Measure[] = [];
let lastWidth = 0;

/** Registra una medición de layout. Se ejecutan en orden de registro. */
export const onMeasure = (fn: Measure): void => {
  measures.push(fn);
};

export function measureAll(): void {
  lastWidth = innerWidth;
  for (const fn of measures) fn();
}

/**
 * Vuelve a medir al redimensionar (con debounce). En móvil se ignoran los cambios
 * solo de alto: la barra del navegador los provoca al hacer scroll.
 */
export function initResize(): void {
  let timer: ReturnType<typeof setTimeout> | undefined;
  addEventListener('resize', () => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      if (innerWidth !== lastWidth || !isMobile()) measureAll();
    }, 160);
  });
}

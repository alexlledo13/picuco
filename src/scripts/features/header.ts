import { $, $$ } from '../core/dom';
import { type FrameTask } from '../core/loop';

/**
 * Cabecera: cambia a tinta sobre secciones claras (data-tono="claro") y se
 * esconde al bajar pasada media pantalla; reaparece al subir.
 */
const PROBE_Y = 42;
const THRESHOLD = 6;

export function initHeader(): FrameTask | undefined {
  const header = $('#cab');
  if (!header) return;
  const sections = $$('[data-tono]');
  let lastY = scrollY;

  return ({ scrollY: y, H }) => {
    const under = sections.filter((s) => s.getBoundingClientRect().top <= PROBE_Y).pop();
    header.classList.toggle('claro', under?.dataset['tono'] === 'claro');
    if (Math.abs(y - lastY) > THRESHOLD) {
      header.classList.toggle('fuera', y > lastY && y > H * 0.5);
      lastY = y;
    }
  };
}

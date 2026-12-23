import { $, $$ } from '../core/dom';
import { REDUCED_MOTION } from '../core/env';
import { clamp, lerp } from '../core/math';
import { lockScroll, unlockScroll } from '../core/scroll-lock';

/**
 * Pantalla de carga: el logo se llena mientras cargan tipografías y fotos del hero
 * y después hace zoom hasta que su hueco ocupa toda la ventana.
 */

const FONTS = [
  '700 1em Poppins',
  '400 1em Montserrat',
  '700 1em Montserrat',
  '400 1em Inter',
  '700 1em Inter',
];
/** Duración mínima de la barra, para que la animación se lea. */
const MIN_MS = REDUCED_MOTION ? 0 : 1700;
/** Si algo se atasca, se abre igualmente. */
const TIMEOUT_MS = 9000;
const ZOOM_MS = REDUCED_MOTION ? 1 : 1250;

export function runLoader(): Promise<void> {
  const root = $('#carga');
  const logo = $<SVGGElement>('#logo-t');
  const levelRect = $<SVGRectElement>('#nivel rect');
  const pct = $('#pct');
  if (!root || !logo || !levelRect || !pct) return Promise.resolve();

  // Dos copias del logo: una recorta el hueco (máscara) y otra se va llenando.
  const zooms = $$<SVGGElement>('.zoom', root);
  const [maskZoom, fillZoom] = zooms;
  const drawing = logo.cloneNode(true) as SVGGElement;
  drawing.removeAttribute('id');
  maskZoom?.append(drawing.cloneNode(true));
  const clipped = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  clipped.setAttribute('clip-path', 'url(#nivel)');
  clipped.append(drawing);
  fillZoom?.append(clipped);

  // El zoom entra por el cuerpo del pico grande (430,500 en el lienzo de 1024 del logo).
  const setZoom = (k: number) => {
    const s0 = Math.min(innerWidth * 0.62, 460) / 1024;
    const x = innerWidth / 2 + (430 - 514) * s0;
    const y = innerHeight * 0.44;
    const transform = `translate(${x} ${y}) scale(${s0 * k}) translate(-430 -500)`;
    for (const z of zooms) z.setAttribute('transform', transform);
  };

  const setLevel = (p: number) => {
    levelRect.setAttribute('height', String(lerp(722, 276, p)));
    pct.textContent = `${Math.round(p * 100)}%`;
  };

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    root.classList.add('abre');
    $('.vacio', root)?.remove();
    const finish = () => {
      root.remove();
      unlockScroll();
    };
    const t0 = performance.now();
    const step = (t: number) => {
      const p = clamp((t - t0) / ZOOM_MS);
      const eased = p * p * (3 - 2 * p);
      setZoom(Math.pow(170, eased));
      if (p < 1) requestAnimationFrame(step);
      else finish();
    };
    requestAnimationFrame(step);
    setTimeout(() => root.isConnected && finish(), ZOOM_MS + 1500);
  };

  lockScroll();
  setZoom(1);
  setLevel(0);

  const tasks: Promise<unknown>[] = [
    ...FONTS.map((f) => document.fonts.load(f)),
    ...$$<HTMLImageElement>('.hero img').map((img) => img.decode()),
  ];
  let done = 0;
  for (const task of tasks) task.catch(() => undefined).then(() => done++);

  return new Promise((resolve) => {
    const t0 = performance.now();
    let shown = 0;
    const timer = setInterval(() => {
      const elapsed = performance.now() - t0;
      const real = done / tasks.length;
      const minimum = MIN_MS ? 1 - Math.pow(1 - clamp(elapsed / MIN_MS), 2.2) : 1;
      shown = Math.max(shown, Math.min(real, minimum));
      setLevel(shown);
      if (shown >= 0.999 || elapsed > TIMEOUT_MS) {
        clearInterval(timer);
        setLevel(1);
        setTimeout(open, REDUCED_MOTION ? 0 : 260);
        resolve();
      }
    }, 16);
  });
}

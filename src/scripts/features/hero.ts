import { $, $$ } from '../core/dom';
import { isMobile } from '../core/env';
import type { FrameTask } from '../core/loop';
import { clamp, lerp } from '../core/math';
import { pointer } from '../core/pointer';

/**
 * Amanecer: el sol sigue al puntero, el titular y las capas de montaña hacen
 * parallax, y el buscador se retira al bajar.
 */
/**
 * Tiempos de salida, en progreso del hero (0–1): el titular y su entradilla, después
 * el buscador, y la cresta que da paso a la siguiente sección.
 */
const TITLE_FADE_START = 0.45;
const TITLE_FADE_LENGTH = 0.35;
const FRONT_FADE_START = 0.55;
const FRONT_FADE_LENGTH = 0.3;
const CREST_START = 0.45;

const smoothstep = (t: number) => t * t * (3 - 2 * t);

export function initHero(): FrameTask | undefined {
  const hero = $('.hero');
  const h1 = $('#h1');
  const intro = $('#entradilla');
  const front = $('#frente');
  const sun = $('#sol');
  const crest = $<SVGSVGElement>('.cresta');
  if (!hero || !h1 || !front || !sun || !crest) return;
  const layers = $$('.capa', hero).map((el) => ({
    el,
    depth: Number(el.dataset['prof'] ?? 0),
    rise: Number(el.dataset['sube'] ?? 0),
  }));

  return ({ H, nx, ny }) => {
    const r = hero.getBoundingClientRect();
    if (r.bottom <= 0) return;
    const p = clamp(-r.top / (r.height - H));
    const riseFactor = isMobile() ? 0.5 : 1;

    sun.style.transform = `translate(${pointer.sx}px, ${lerp(H * 0.2, H * 0.62, clamp(pointer.sy / H)) + p * H * 0.3}px)`;
    // El titular y su entradilla bajan juntos y se desvanecen mientras la montaña sube.
    const titleMove = `translate(${-nx * 14}px, ${p * H * 0.2 - ny * 8}px)`;
    const fade = clamp((p - TITLE_FADE_START) / TITLE_FADE_LENGTH);
    for (const el of intro ? [h1, intro] : [h1]) {
      el.style.transform = titleMove;
      el.style.opacity = String(1 - smoothstep(fade));
      el.style.visibility = fade >= 1 ? 'hidden' : '';
    }
    for (const { el, depth, rise } of layers) {
      const y = (p * rise * riseFactor * H) / 100 - ny * depth * 0.5 - (depth > 15 ? 8 : 0);
      el.style.transform = `translate(${-nx * depth * 1.6}px, ${y}px) scale(${1.03 + p * 0.05})`;
    }
    front.style.transform = `translateY(${-p * H * 0.04}px)`;
    const frontFade = clamp((p - FRONT_FADE_START) / FRONT_FADE_LENGTH);
    front.style.opacity = String(1 - smoothstep(frontFade));
    front.style.visibility = frontFade >= 1 ? 'hidden' : '';
    crest.style.transform = `translateY(${(1 - clamp((p - CREST_START) / (1 - CREST_START))) * 101}%)`;
  };
}

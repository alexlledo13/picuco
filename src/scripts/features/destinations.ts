import { $, $$ } from '../core/dom';
import { inView, type FrameTask } from '../core/loop';
import { clamp, lerp } from '../core/math';

/**
 * Destinos como perfil de una ruta: la sección se fija y el scroll vertical mueve
 * la pista en horizontal. Una curva une las tarjetas y se va dibujando.
 */
const SAMPLES = 300;

export function initDestinations(): { frame: FrameTask; measure: () => void } | undefined {
  const section = $('#destinos');
  const track = $('#pista');
  const svg = $<SVGSVGElement>('.pista > svg');
  const guide = $<SVGPathElement>('.pista .g');
  const route = $<SVGPathElement>('.pista .v');
  const intro = $('.pista .in');
  const types = $('.tipos');
  if (!section || !track || !svg || !guide || !route || !intro || !types) return;
  const cards = $$('.dest', track);

  let trackWidth = 0;
  let length = 0;
  let centers: number[] = [];
  /** x de la curva en SAMPLES+1 puntos equidistantes de su longitud. */
  let table: number[] = [];

  const measure = () => {
    const H = innerHeight;
    trackWidth = track.scrollWidth;
    section.style.height = `${H + Math.max(0, trackWidth - innerWidth)}px`;
    centers = cards.map((c) => c.offsetLeft + c.offsetWidth / 2);

    const points: [number, number][] = [
      [-20, H * 0.93],
      [intro.offsetWidth * 0.7, H * 0.9],
      ...cards.map((c, i): [number, number] => [centers[i]!, c.offsetTop - 25]),
      [types.offsetLeft + 60, H * 0.17],
      [trackWidth + 20, H * 0.12],
    ];
    let d = `M${points[0]![0]} ${points[0]![1]}`;
    for (let i = 1; i < points.length; i++) {
      const [ax, ay] = points[i - 1]!;
      const [bx, by] = points[i]!;
      const m = (bx - ax) * 0.5;
      d += `C${ax + m} ${ay} ${bx - m} ${by} ${bx} ${by}`;
    }

    svg.setAttribute('width', String(trackWidth));
    svg.setAttribute('viewBox', `0 0 ${trackWidth} ${H}`);
    svg.style.width = `${trackWidth}px`;
    guide.setAttribute('d', d);
    route.setAttribute('d', d);
    length = route.getTotalLength();
    route.style.strokeDasharray = `${length} ${length}`;
    table = Array.from(
      { length: SAMPLES + 1 },
      (_, i) => route.getPointAtLength((length * i) / SAMPLES).x,
    );
  };

  const frame: FrameTask = ({ W, H }) => {
    const r = section.getBoundingClientRect();
    if (!inView(r, H)) return;
    const travel = Math.max(0, trackWidth - W);
    const x = clamp(-r.top, 0, travel);
    track.style.transform = `translate3d(${-x}px, 0, 0)`;

    // La «cabeza» del trazo avanza por delante del scroll, del 30 % al 86 % de la pantalla.
    const head = x + W * lerp(0.3, 0.86, clamp(x / Math.max(1, travel)));
    const k = table.findIndex((v) => v >= head);
    const drawn = k < 0 ? 1 : k / SAMPLES;
    route.style.strokeDashoffset = String(length * (1 - drawn));
    cards.forEach((c, i) => c.classList.toggle('paso', centers[i]! <= head));
  };

  return { frame, measure };
}

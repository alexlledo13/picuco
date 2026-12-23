import { $, $$ } from '../core/dom';
import { isMobile, REDUCED_MOTION } from '../core/env';
import { inView, type FrameTask } from '../core/loop';
import { damp, wrap } from '../core/math';
import { pointer } from '../core/pointer';
import { ACTIVITIES, INITIAL_ACTIVITY } from '@/data/experiences';

/**
 * Explora por experiencia: el número de experiencias de la actividad elegida se
 * dibuja con puntos que huyen del puntero, y tres filas de fichas se desplazan sin fin.
 * Sin interacción, la actividad cambia sola cada pocos segundos.
 */

/** Margen del lienzo alrededor de la caja, para que los puntos puedan salirse. */
const BLEED = 50;
const AUTO_MS = 3200;
const ROW_SPEED = 46;
const ROW_PACE = [1, 0.86, 1.17];
const INK = '#212121';

interface Dot {
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** Escala del radio. */
  r: number;
  /** Rigidez del muelle hacia su destino. */
  k: number;
  tx: number;
  ty: number;
}

interface Row {
  el: HTMLElement;
  dir: 1 | -1;
  x: number;
  speed: number;
  /** Ritmo propio de la fila: así dos filas nunca avanzan emparejadas. */
  pace: number;
  hovered: boolean;
  /** Ancho de una vuelta: de la primera ficha a su copia (la fila lleva el catálogo dos veces). */
  period: number;
}

/**
 * Se mide con la posición real de las fichas y no con scrollWidth: Safari calcula el
 * ancho intrínseco de la fila con el tamaño original de las fotos y lo infla.
 */
const measurePeriod = (row: HTMLElement): number => {
  const first = row.children[0] as HTMLElement | undefined;
  const copy = row.children[ACTIVITIES.length] as HTMLElement | undefined;
  return first && copy ? copy.offsetLeft - first.offsetLeft : 0;
};

export function initExperiences(): { frame: FrameTask; measure: () => void } | undefined {
  const section = $('#experiencias');
  const box = $('.cifra');
  const canvas = $<HTMLCanvasElement>('#puntos');
  const label = $('#cual');
  const rowsEl = $('#filas');
  const ctx = canvas?.getContext('2d');
  if (!section || !box || !canvas || !ctx || !label || !rowsEl) return;

  const rows: Row[] = $$('.fila', rowsEl).map((el, k) => ({
    el,
    // Sentidos alternos: 1.ª fila hacia la derecha, 2.ª a la izquierda, 3.ª a la derecha.
    dir: k % 2 ? -1 : 1,
    x: 0,
    speed: 1,
    pace: ROW_PACE[k % ROW_PACE.length]!,
    hovered: false,
    period: 0,
  }));
  const tiles = $$<HTMLAnchorElement>('.fila a', rowsEl);

  let current = INITIAL_ACTIVITY;
  let dots: Dot[] = [];
  let dpr = 1;
  let stamp: HTMLCanvasElement | null = null;
  let stampSize = 0;
  let lastManual = 0;
  let touch = false;
  let inside = false;

  const sizeCanvas = () => {
    dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = canvas.offsetWidth * dpr;
    canvas.height = canvas.offsetHeight * dpr;
  };

  /** Rasteriza la cifra fuera de pantalla y reparte los puntos por sus píxeles. */
  const shape = (i: number) => {
    const W = box.offsetWidth;
    const H = box.offsetHeight;
    if (!W || !H) return;
    const text = String(ACTIVITIES[i]!.count);

    const off = document.createElement('canvas');
    off.width = W;
    off.height = H;
    const c = off.getContext('2d', { willReadFrequently: true });
    if (!c) return;
    const setFont = (size: number) => {
      c.font = `700 ${size}px Poppins`;
      if ('letterSpacing' in c) c.letterSpacing = `${-size * 0.03}px`;
    };
    setFont(100);
    const fs = Math.min(H * 1.34, (W / c.measureText(text).width) * 100 * 0.98);
    setFont(fs);
    c.fillText(text, -fs * 0.03, H / 2 + fs * 0.35);

    const px = c.getImageData(0, 0, W, H).data;
    const count = isMobile() ? 900 : 1700;
    let area = 0;
    for (let k = 3; k < px.length; k += 16) if (px[k]! > 130) area += 4;
    const step = Math.sqrt(area / count / 0.88) * 1.01;

    // Retícula hexagonal sobre la forma, barajada.
    const cells: [number, number][] = [];
    let row = 0;
    for (let y = 0; y < H; y += step * 0.88, row++) {
      for (let x = ((row % 2) * step) / 2; x < W; x += step) {
        if (px[((y | 0) * W + (x | 0)) * 4 + 3]! > 130) cells.push([x + BLEED, y + BLEED]);
      }
    }
    for (let k = cells.length - 1; k > 0; k--) {
      const q = (Math.random() * (k + 1)) | 0;
      [cells[k], cells[q]] = [cells[q]!, cells[k]!];
    }
    if (!cells.length) return;

    if (!dots.length) {
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * W + BLEED,
        y: Math.random() * H + BLEED,
        vx: 0,
        vy: 0,
        r: 0.72 + Math.random() * 0.34,
        k: 0.045 + Math.random() * 0.05,
        tx: 0,
        ty: 0,
      }));
    }
    dots.forEach((p, k) => {
      const [cx, cy] = cells[k % cells.length]!;
      p.tx = cx;
      p.ty = cy;
      // Los puntos sobrantes se apilan cerca de una celda, con algo de ruido.
      if (k >= cells.length) {
        p.tx += (Math.random() - 0.5) * step;
        p.ty += (Math.random() - 0.5) * step;
      }
      if (REDUCED_MOTION) {
        p.x = p.tx;
        p.y = p.ty;
      }
    });

    // Un único círculo pre-renderizado que se estampa para cada punto.
    const R = step * 0.42;
    stamp = document.createElement('canvas');
    stamp.width = stamp.height = Math.ceil(R * 2 * dpr) + 2;
    const s = stamp.getContext('2d');
    if (!s) return;
    s.fillStyle = INK;
    s.arc(stamp.width / 2, stamp.width / 2, R * dpr, 0, Math.PI * 2);
    s.fill();
    stampSize = stamp.width / dpr;
  };

  const select = (i: number, force = false) => {
    if (i === current && !force) return;
    current = i;
    const a = ACTIVITIES[i]!;
    const count = document.createElement('span');
    count.className = 'vh';
    count.textContent = String(a.count);
    const small = document.createElement('small');
    small.textContent = 'experiencias';
    label.replaceChildren(count, small, a.name);
    for (const t of tiles) t.classList.toggle('on', Number(t.dataset['i']) === i);
    shape(i);
  };

  const drawDots = () => {
    if (!stamp) return;
    const W = canvas.offsetWidth;
    const H = canvas.offsetHeight;
    const b = canvas.getBoundingClientRect();
    const mx = pointer.x - b.left;
    const my = pointer.y - b.top;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    for (const p of dots) {
      if (!REDUCED_MOTION) {
        // Repulsión del puntero en un radio de 110 px y muelle amortiguado hacia el destino.
        const dx = p.x - mx;
        const dy = p.y - my;
        const q = dx * dx + dy * dy;
        if (pointer.alive && q < 12100 && q > 1) {
          const d = Math.sqrt(q);
          const f = ((1 - d / 110) * 3.2) / d;
          p.vx += dx * f;
          p.vy += dy * f;
        }
        p.vx = (p.vx + (p.tx - p.x) * p.k) * 0.8;
        p.vy = (p.vy + (p.ty - p.y) * p.k) * 0.8;
        p.x += p.vx;
        p.y += p.vy;
      }
      const size = stampSize * p.r;
      ctx.drawImage(stamp, p.x - size / 2, p.y - size / 2, size, size);
    }
  };

  // Interacción con las fichas.
  for (const tile of tiles) {
    const i = Number(tile.dataset['i']);
    const row = rows.find((r) => r.el === tile.parentElement);
    tile.addEventListener('pointerenter', (e) => {
      if (e.pointerType !== 'mouse') return;
      lastManual = performance.now();
      select(i);
    });
    tile.addEventListener('focus', () => {
      if (!tile.matches(':focus-visible')) return;
      lastManual = performance.now();
      select(i);
      if (row) row.x = tile.offsetLeft - 20;
      rowsEl.scrollLeft = 0;
    });
    tile.addEventListener('pointerdown', (e) => (touch = e.pointerType !== 'mouse'));
    // En táctil: el primer toque elige, el segundo abre.
    tile.addEventListener('click', (e) => {
      lastManual = performance.now();
      if (touch && current !== i) {
        e.preventDefault();
        select(i);
      }
    });
  }
  for (const row of rows) {
    row.el.addEventListener('pointerenter', (e) => (row.hovered = e.pointerType === 'mouse'));
    row.el.addEventListener('pointerleave', () => (row.hovered = false));
  }

  const frame: FrameTask = ({ t, dt, H }) => {
    const r = section.getBoundingClientRect();
    const centered = r.top < H * 0.6 && r.bottom > H * 0.3;
    if (centered && !inside) lastManual = t; // al entrar, da tiempo antes del primer cambio
    inside = centered;
    if (!inView(r, H)) return;

    if (rows.some((row) => row.hovered)) lastManual = t;
    if (!REDUCED_MOTION && t - lastManual > AUTO_MS) {
      lastManual = t;
      select((current + 5) % ACTIVITIES.length);
    }

    const focused = document.activeElement;
    for (const row of rows) {
      if (!row.period) row.period = measurePeriod(row.el);
      if (!row.period) continue;
      const hasFocus = !!focused && row.el.contains(focused) && focused.matches(':focus-visible');
      row.speed += ((row.hovered || hasFocus ? 0 : 1) - row.speed) * damp(6, dt);
      if (!REDUCED_MOTION) row.x += -row.dir * dt * ROW_SPEED * row.pace * row.speed;
      row.el.style.transform = `translate3d(${-wrap(row.x, row.period)}px, 0, 0)`;
    }
    drawDots();
  };

  const measure = () => {
    for (const row of rows) row.period = measurePeriod(row.el);
    sizeCanvas();
    shape(current);
  };

  return { frame, measure };
}

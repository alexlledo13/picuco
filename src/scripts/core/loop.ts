import { REDUCED_MOTION } from './env';
import { lerp } from './math';
import { pointer, stepPointer } from './pointer';
import { stepSmoothScroll } from './smooth-scroll';

/** Estado compartido de cada fotograma. */
export interface Frame {
  /** Marca de tiempo de requestAnimationFrame (ms). */
  t: number;
  /** Segundos desde el fotograma anterior (máx. 0,05). */
  dt: number;
  W: number;
  H: number;
  scrollY: number;
  /** Velocidad de scroll suavizada (px/fotograma). */
  velocity: number;
  /** Puntero suavizado normalizado a [-0.5, 0.5]; 0 con movimiento reducido. */
  nx: number;
  ny: number;
}

export type FrameTask = (frame: Frame) => void;

const tasks: FrameTask[] = [];

/** Registra una tarea por fotograma. Se ejecutan en orden de registro. */
export const onFrame = (task: FrameTask): void => {
  tasks.push(task);
};

/** Un único requestAnimationFrame para toda la página. */
export function startLoop(): void {
  let last = performance.now();
  let lastY = scrollY;
  let velocity = 0;

  const tick = (t: number) => {
    const dt = Math.min(0.05, (t - last) / 1000);
    last = t;

    stepSmoothScroll(dt);
    const y = scrollY;
    velocity = lerp(velocity, y - lastY, 0.2);
    lastY = y;
    stepPointer(dt);

    const W = innerWidth;
    const H = innerHeight;
    const frame: Frame = {
      t,
      dt,
      W,
      H,
      scrollY: y,
      velocity,
      nx: REDUCED_MOTION ? 0 : pointer.sx / W - 0.5,
      ny: REDUCED_MOTION ? 0 : pointer.sy / H - 0.5,
    };
    for (const task of tasks) task(frame);
    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);
}

/** ¿Está el rectángulo dentro del viewport vertical? */
export const inView = (r: DOMRect, H: number): boolean => r.top < H && r.bottom > 0;

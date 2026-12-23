/** Limita v al intervalo [min, max]. */
export const clamp = (v: number, min = 0, max = 1): number => Math.min(max, Math.max(min, v));

/** Interpolación lineal de a a b. */
export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Factor de suavizado independiente de los fps (amortiguación exponencial). */
export const damp = (rate: number, dt: number): number => 1 - Math.exp(-dt * rate);

/** Módulo siempre positivo, para bucles infinitos. */
export const wrap = (v: number, size: number): number => ((v % size) + size) % size;

/** Preferencias y capacidades del dispositivo, leídas una vez al cargar. */

export const REDUCED_MOTION = matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Ratón o trackpad (no táctil). */
export const FINE_POINTER = matchMedia('(hover: hover) and (pointer: fine)').matches;

/** Mismo corte que las media queries de CSS. */
export const MOBILE_BREAKPOINT = 900;

export const isMobile = (): boolean => innerWidth <= MOBILE_BREAKPOINT;

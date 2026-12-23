/** Bloqueo del scroll de la página (pantalla de carga, menú abierto). */
const CLASS = 'quieto';

export const lockScroll = (): void => document.body.classList.add(CLASS);
export const unlockScroll = (): void => document.body.classList.remove(CLASS);
export const isScrollLocked = (): boolean => document.body.classList.contains(CLASS);

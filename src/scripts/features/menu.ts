import { $, $$ } from '../core/dom';
import { lockScroll, unlockScroll } from '../core/scroll-lock';
import { stopSmoothScroll } from '../core/smooth-scroll';

/** Menú a pantalla completa que se abre en círculo desde el botón. */

let closeImpl: (restoreFocus?: boolean) => void = () => undefined;

/** Cierra el menú si está abierto. */
export const closeMenu = (restoreFocus = true): void => closeImpl(restoreFocus);

export function initMenu(): void {
  const menu = $('#menu');
  const opener = $<HTMLButtonElement>('#abre');
  const closer = $<HTMLButtonElement>('#cierra');
  if (!menu || !opener || !closer) return;
  const background = [$('#cab'), $('#contenido')].filter((el): el is HTMLElement => !!el);

  const open = () => {
    const r = opener.getBoundingClientRect();
    menu.style.setProperty('--cx', `${r.left + r.width / 2}px`);
    menu.style.setProperty('--cy', `${r.top + r.height / 2}px`);
    menu.inert = false;
    menu.classList.add('on');
    for (const el of background) el.inert = true;
    opener.setAttribute('aria-expanded', 'true');
    lockScroll();
    stopSmoothScroll();
    setTimeout(() => closer.focus(), 60);
  };

  closeImpl = (restoreFocus = true) => {
    if (!menu.classList.contains('on')) return;
    menu.classList.remove('on');
    menu.inert = true;
    for (const el of background) el.inert = false;
    opener.setAttribute('aria-expanded', 'false');
    unlockScroll();
    if (restoreFocus) opener.focus();
  };

  opener.addEventListener('click', open);
  closer.addEventListener('click', () => closeMenu());
  addEventListener('keydown', (e) => e.key === 'Escape' && closeMenu());

  // Cada entrada muestra su foto al pasar o enfocar.
  const photos = $$('#menu-f img');
  $$('#menu-l a').forEach((link, i) => {
    const show = () => photos.forEach((img, j) => img.classList.toggle('on', i === j));
    link.addEventListener('pointerenter', show);
    link.addEventListener('focus', show);
  });
}

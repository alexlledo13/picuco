import { scrollToY } from '../core/smooth-scroll';
import { closeMenu } from './menu';

/** La noche entra con un valle que solapa la sección anterior: compensa ese desfase. */
const OFFSETS: Record<string, (W: number) => number> = {
  organizamos: (W) => W * 0.1,
};

/** Enlaces internos (#id): scroll suave, cierra el menú y actualiza la URL sin saltos. */
export function initAnchors(): void {
  document.addEventListener('click', (e) => {
    if (!(e.target instanceof Element)) return;
    const link = e.target.closest<HTMLAnchorElement>('a[href^="#"]');
    const hash = link?.getAttribute('href');
    if (!link || !hash || hash === '#') return;
    const dest = document.querySelector<HTMLElement>(hash);
    if (!dest) return;
    e.preventDefault();
    closeMenu(false);
    if (link.classList.contains('salto')) {
      dest.tabIndex = -1;
      dest.focus();
    }
    const offset = OFFSETS[dest.id]?.(innerWidth) ?? 0;
    scrollToY(dest.getBoundingClientRect().top + scrollY + offset);
    history.replaceState(null, '', hash);
  });
}

/** Al cargar con #id en la URL, salta a esa sección (la carga bloqueaba el scroll). */
export function jumpToInitialHash(): void {
  if (!location.hash) return;
  const dest = document.querySelector(location.hash);
  if (dest) scrollTo(0, dest.getBoundingClientRect().top + scrollY);
}

import { $$ } from '../core/dom';

/** Añade .ya a [data-r] y [data-t] la primera vez que entran en pantalla. */
export function initReveal(): void {
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (!e.isIntersecting) continue;
        e.target.classList.add('ya');
        io.unobserve(e.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  for (const el of $$('[data-r], [data-t]')) io.observe(el);
}

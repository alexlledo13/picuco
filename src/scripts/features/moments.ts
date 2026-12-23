import { $$ } from '../core/dom';

/**
 * Abanico de momentos: el panel activo se despliega.
 * Ratón: al pasar. Teclado: al enfocar. Táctil: el primer toque despliega, el segundo abre.
 */
export function initMoments(): void {
  const panels = $$<HTMLAnchorElement>('.mom');
  const activate = (panel: HTMLElement) =>
    panels.forEach((p) => p.classList.toggle('on', p === panel));

  for (const panel of panels) {
    panel.addEventListener('pointerenter', (e) => e.pointerType === 'mouse' && activate(panel));
    panel.addEventListener('focus', () => panel.matches(':focus-visible') && activate(panel));
    panel.addEventListener('click', (e) => {
      if (panel.classList.contains('on')) return;
      e.preventDefault();
      activate(panel);
    });
  }
}

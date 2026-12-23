/**
 * Punto de entrada del comportamiento de la página.
 *
 * - Interacciones sueltas (menú, buscador, acordeón…) se inicializan una vez.
 * - Las animaciones ligadas al scroll comparten un único requestAnimationFrame
 *   (core/loop.ts) y se ejecutan en el orden en que se registran aquí.
 * - Las mediciones de layout se repiten al redimensionar (core/resize.ts).
 *
 * Cada módulo devuelve undefined si su sección no está en la página, así que
 * quitar una sección del HTML no rompe nada.
 */
import { onFrame, startLoop } from './core/loop';
import { initPointer } from './core/pointer';
import { initResize, measureAll, onMeasure } from './core/resize';
import { initSmoothScroll } from './core/smooth-scroll';
import { initAnchors, jumpToInitialHash } from './features/anchors';
import { initDestinations } from './features/destinations';
import { initDragStrip } from './features/drag-strip';
import { initExperiences } from './features/experiences';
import { initFamilies } from './features/families';
import { initGiftCard } from './features/gift-card';
import { initHeader } from './features/header';
import { initHero } from './features/hero';
import { runLoader } from './features/loader';
import { initMagnet } from './features/magnet';
import { initMenu } from './features/menu';
import { initMoments } from './features/moments';
import { initNight } from './features/night';
import { initPillars } from './features/pillars';
import { initReveal } from './features/reveal';
import { initSearch } from './features/search';
import { initTilt } from './features/tilt';
import { initTrips } from './features/trips';
import { initZonesMap } from './features/zones-map';

// Núcleo
initPointer();
initSmoothScroll();
initResize();

// Interacciones
initMenu();
initAnchors();
initReveal();
initFamilies();
initMoments();
initDragStrip();
initSearch();
initGiftCard();
initZonesMap();

// Animaciones por fotograma (en orden de la página; la cabecera al final)
const destinations = initDestinations();
const experiences = initExperiences();
const trips = initTrips();

for (const task of [
  initHero(),
  initPillars(),
  destinations?.frame,
  experiences?.frame,
  trips?.frame,
  initNight(),
  // Interacción con el cursor: fotos que se inclinan y botones magnéticos
  initTilt(),
  initMagnet(),
  initHeader(),
]) {
  if (task) onFrame(task);
}

// Mediciones de layout
for (const measure of [destinations?.measure, trips?.measure, experiences?.measure]) {
  if (measure) onMeasure(measure);
}

startLoop();

void runLoader().then(() => {
  // Con las tipografías ya cargadas, la cifra de puntos se rasteriza bien.
  measureAll();
  jumpToInitialHash();
});

import { ROUTES } from '@/config/site';
import { DESTINATIONS } from './destinations';
import { FAMILIES, FEATURED } from './experiences';
import { TRIPS } from './trips';
import { ZONES } from './zones';

export interface SearchEntry {
  label: string;
  group: string;
  /** Ruta del catálogo de picuco.com. */
  path: string;
}

/** Todo lo que el buscador del hero puede sugerir, sacado del contenido de la página. */
export const SEARCH_INDEX: SearchEntry[] = [
  ...FAMILIES.flatMap((f) =>
    f.items.map((i) => ({
      label: i.name,
      group: 'Experiencias',
      path: `${ROUTES.activityTypes}${f.slug}/${i.slug}`,
    })),
  ),
  ...DESTINATIONS.map((d) => ({ label: d.name, group: 'Destinos', path: `/regions/${d.slug}/` })),
  ...ZONES.map((z) => ({ label: z.name, group: 'Qué hacer en', path: `/what-in/${z.slug}/` })),
  ...TRIPS.map((t) => ({ label: t.title, group: 'Viajes', path: `/trips/${t.path}` })),
  ...FEATURED.map((e) => ({
    label: e.title,
    group: 'Experiencias',
    path: `/activities/${e.slug}`,
  })),
];

/**
 * Configuración global del sitio.
 * Todos los enlaces del catálogo apuntan a la web real de Picuco.
 */
export const SITE = {
  name: 'Picuco',
  title: 'Picuco · Concepto de rediseño no oficial',
  description:
    'Actividades, tours y atracciones, para viajeros y público local. Cuéntanos tu plan: te asesoramos entre toda la oferta y te llevamos hasta la reserva.',
  lang: 'es',
  themeColor: '#EE6201',
  email: 'hola@picuco.com',
  legalId: 'CICMA 4970',
  catalogBase: 'https://www.picuco.com/es-es',
  searchUrl: 'https://www.picuco.com/es-es/search/',
} as const;

/** Rutas base del catálogo. */
export const ROUTES = {
  activityTypes: '/activity-types/',
} as const;

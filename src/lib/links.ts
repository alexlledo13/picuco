import { SITE } from '@/config/site';

/** URL absoluta en picuco.com a partir de una ruta del catálogo. */
export const catalogUrl = (path: string): string => SITE.catalogBase + path;

/** Atributos para un enlace externo que abre en pestaña nueva. */
export const external = (href: string) => ({ href, target: '_blank', rel: 'noopener' }) as const;

/** Atributos para un enlace al catálogo de picuco.com. */
export const catalog = (path: string) => external(catalogUrl(path));

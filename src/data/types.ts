/** Nombre de un archivo de src/assets/img sin extensión. Se valida en build. */
export type ImageKey = string;

/** Enlace a una sección de esta misma página. */
export interface MenuItem {
  label: string;
  href: `#${string}`;
  image: ImageKey;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface Destination {
  name: string;
  kinds: string;
  slug: string;
  image: ImageKey;
  /** Altura de la tarjeta en el perfil de la ruta, en vh. */
  elevation: number;
}

export interface DestinationType {
  name: string;
  slug: string;
}

export interface Activity {
  name: string;
  /** Número de experiencias disponibles en el catálogo. */
  count: number;
  slug: string;
  image: ImageKey;
}

export interface ActivityFamily {
  name: string;
  slug: string;
  /** Foto de portada de la familia. */
  image: ImageKey;
  /** Con `image`, la entrada cambia la foto al pasar el ratón; `count` se muestra en la leyenda. */
  items: { name: string; slug: string; image?: ImageKey; count?: number }[];
}

export interface FeaturedExperience {
  title: string;
  kind: string;
  place: string;
  price: string;
  slug: string;
  image: ImageKey;
}

export interface Moment {
  name: string;
  description: string;
  slug: string;
  image: ImageKey;
}

export interface Zone {
  name: string;
  slug: string;
}

export interface Trip {
  kicker: string;
  title: string;
  options: { label: string; nights: string }[];
  nights?: string;
  price: string;
  /** Ruta relativa a /trips/. */
  path: string;
  image: ImageKey;
  background: string;
  foreground: string;
}

export interface Guide {
  title: string;
  category: string;
  date: string;
  slug: string;
  image: ImageKey;
  excerpt?: string;
}

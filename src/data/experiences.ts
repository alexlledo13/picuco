import type { Activity, ActivityFamily, FeaturedExperience } from './types';

export const ACTIVITIES: Activity[] = [
  { name: 'Kayak', count: 94, slug: 'kayak', image: 'a_kayak' },
  { name: 'Rafting', count: 41, slug: 'rafting', image: 'a_rafting' },
  { name: 'Puenting', count: 54, slug: 'puenting', image: 'a_puenting' },
  { name: 'Paseo en Helicóptero', count: 28, slug: 'paseo-en-helicoptero', image: 'a_heli' },
  {
    name: 'Barranquismo (Cañoning)',
    count: 120,
    slug: 'barranquismo-canoning',
    image: 'a_barranco',
  },
  { name: 'Paddle surf', count: 29, slug: 'paddle-surf', image: 'a_paddle' },
  { name: 'Vía ferrata', count: 201, slug: 'via-ferrata', image: 'a_ferrata' },
  { name: 'Buceo y Submarinismo', count: 95, slug: 'buceo-submarinismo', image: 'a_buceo' },
  { name: 'Parapente', count: 91, slug: 'parapente', image: 'a_parapente' },
  { name: 'Senderismo', count: 426, slug: 'senderismo', image: 'a_senderismo' },
  { name: 'Escalada en roca', count: 200, slug: 'escalada-en-roca', image: 'a_escalada' },
  { name: 'Quads', count: 12, slug: 'quads', image: 'a_quads' },
];

/** Actividad con la que arranca la sección: la más numerosa (Senderismo). */
export const INITIAL_ACTIVITY = 9;

/** Familia de actividades de turismo activo: su enlace va a /activity-types/turismo-activo/<slug>. */
export const ACTIVE_FAMILY_SLUG = 'turismo-activo';

const list = (pairs: [string, string][]) => pairs.map(([name, slug]) => ({ name, slug }));

export const FAMILIES: ActivityFamily[] = [
  {
    name: 'Turismo activo',
    slug: ACTIVE_FAMILY_SLUG,
    image: 'm_aventura',
    items: ACTIVITIES.map(({ name, slug, image, count }) => ({ name, slug, image, count })),
  },
  {
    name: 'Gastronomía',
    slug: 'gastronomia',
    image: 's_autenticas',
    items: list([
      ['Enoturismo', 'enoturismo'],
      ['Cenas temáticas y pop-ups', 'cenas-tematicas-y-pop-ups'],
      ['Clases de cocina', 'clases-de-cocina'],
      ['Rutas y ferias gourmet', 'rutas-y-ferias-gourmet'],
      ['Cata de quesos', 'cata-de-quesos'],
      ['Productores locales y granjas visitables', 'productores-locales-y-granjas-visitables'],
      ['Cata de cervezas artesanas', 'cata-de-cervezas-artesanas'],
      ['Mercados de comida', 'mercados-de-comida'],
      ['Bicibirra', 'bicibirra'],
      ['Cata de aceite de oliva', 'cata-de-aceite-de-oliva'],
      ['Cata de jamón y embutidos', 'cata-de-jamon-y-embutidos'],
      ['Talleres de repostería', 'talleres-de-reposteria'],
    ]),
  },
  {
    name: 'Cultura y patrimonio',
    slug: 'cultura-patrimonio',
    image: 'b_pueblos',
    items: list([
      ['Visitas Guiadas', 'visitas-guiadas'],
      ['Rutas históricas', 'rutas-historicas'],
      ['Paseos en Barco', 'paseos-en-barco'],
      ['Castillos y sitios históricos', 'castillos-y-sitios-historicos'],
      ['Museos y exposiciones', 'museos-y-exposiciones'],
      ['Teatros y espectáculos tradicionales', 'teatros-y-espectaculos-tradicionales'],
      ['Sitios arqueológicos', 'sitios-arqueologicos'],
      ['Rutas literarias', 'rutas-literarias'],
      ['Rutas cinematográficas', 'rutas-cinematograficas'],
      ['Artesanía tradicional', 'artesania-tradicional'],
      ['Jardines históricos', 'jardines-historicos'],
      ['Rutas de personajes históricos', 'rutas-de-personajes-historicos'],
    ]),
  },
  {
    name: 'Naturaleza y wellness',
    slug: 'naturaleza-wellness',
    image: 'm_bienestar',
    items: list([
      ['Observación de Fauna', 'observacion-de-fauna'],
      ['Avistamiento de aves', 'avistamiento-de-aves'],
      ['Micología', 'micologia'],
      ['Avistamiento de Cetáceos', 'avistamiento-de-cetaceos'],
      ['Spas naturales', 'spas-naturales'],
      ['Fotografía de naturaleza', 'fotografia-de-naturaleza'],
      ['Agricultura ecológica', 'agricultura-ecologica'],
      ['Rutas de hierbas', 'rutas-de-hierbas'],
      ['Manantiales termales', 'manantiales-termales'],
      ['Baños de bosque', 'banos-de-bosque'],
    ]),
  },
];

export const FEATURED: FeaturedExperience[] = [
  {
    title: 'Espeleología en la Cueva de Fuentemolinos, Burgos',
    kind: 'Espeleología',
    place: 'Belorado, Burgos',
    price: '38,00 €',
    slug: 'espeleologia-cueva-fuentemolinos-puras-villafranca',
    image: 'e_fuentemolinos',
  },
  {
    title: 'Gymkhana cultural guiada en el Madrid de los Austrias',
    kind: 'Gymkana',
    place: 'Madrid',
    price: '6,00 €',
    slug: 'gymkhana-madrid-austrias',
    image: 'e_gymkhana',
  },
  {
    title: 'Curso de tiro con arco para principiantes en Leioa',
    kind: 'Tiro con arco',
    place: 'Portugalete, Vizcaya',
    price: '40,00 €',
    slug: 'tiro-arco-leioa',
    image: 'e_arco',
  },
  {
    title: 'Puenting en el Puente de Atxaspi, Bizkaia',
    kind: 'Puenting',
    place: 'Berriatua, Vizcaya',
    price: '65,00 €',
    slug: 'puenting-puente-atxaspi',
    image: 'e_atxaspi',
  },
  {
    title: 'Paseos y rutas a caballo en la Costa da Morte, A Coruña',
    kind: 'Equitación / Rutas a caballo',
    place: 'Muxía, A Coruña',
    price: '25,00 €',
    slug: 'paseo-caballo-costa-da-morte-galicia',
    image: 'e_morte',
  },
  {
    title: 'Ruta guiada en kayak por el río Ebro entre Miravet y Benifallet',
    kind: 'Kayak',
    place: 'Miravet, Tarragona',
    price: '25,00 €',
    slug: 'hacer-kayak-ruta-miravet-benifallet-tarragona',
    image: 'e_ebro',
  },
  {
    title: 'Vuelo en avioneta por Doñana, el Guadalquivir y la Costa de Cádiz',
    kind: 'Vuelo en avioneta',
    place: 'Cádiz, Andalucía',
    price: '165,00 €',
    slug: 'vuelo-panoramico-avioneta-cadiz-sevilla',
    image: 'e_avioneta',
  },
  {
    title: 'Ruta a caballo por la playa de la Barrosa al atardecer',
    kind: 'Equitación / Rutas a caballo',
    place: 'Chiclana de la Frontera, Cádiz',
    price: '50,00 €',
    slug: 'ruta-caballo-playa-barrosa-cadiz',
    image: 'e_barrosa',
  },
];

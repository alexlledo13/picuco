import type { Destination, DestinationType } from './types';

export const DESTINATIONS: Destination[] = [
  {
    name: 'Lagos de Covadonga',
    kinds: 'Montaña · Río o lago',
    slug: 'lagos-de-covadonga',
    image: 'd_covadonga',
    elevation: 27,
  },
  {
    name: 'Costa Brava',
    kinds: 'Costa · Región escénica / singular',
    slug: 'costa-brava-escapadas',
    image: 'd_costabrava',
    elevation: 31,
  },
  {
    name: 'Parque Nacional de Doñana',
    kinds: 'Costa · Parque natural / nacional · Río o lago',
    slug: 'parque-natural-de-donana',
    image: 'd_donana',
    elevation: 25,
  },
  {
    name: 'Desfiladero de los Gaitanes',
    kinds: 'Montaña · Región escénica / singular',
    slug: 'desfiladero-de-los-gaitanes',
    image: 'd_gaitanes',
    elevation: 19,
  },
  {
    name: 'Parque Nacional de los Picos de Europa',
    kinds: 'Montaña · Parque natural / nacional',
    slug: 'parque-nacional-de-los-picos-de-europa',
    image: 'd_picos',
    elevation: 16,
  },
  {
    name: 'Islas Cíes',
    kinds: 'Isla · Parque natural / nacional',
    slug: 'islas-cies-galicia',
    image: 'd_cies',
    elevation: 31,
  },
  {
    name: 'Parque Nacional de Sierra Nevada',
    kinds: 'Montaña · Parque natural / nacional',
    slug: 'parque-nacional-de-sierra-nevada',
    image: 'd_nevada',
    elevation: 17,
  },
  {
    name: 'Valle de Arán',
    kinds: 'Valle · Zona rural',
    slug: 'valle-de-aran-espana',
    image: 'd_aran',
    elevation: 25,
  },
  {
    name: 'Sierra de Tramuntana',
    kinds: 'Montaña · Región escénica / singular',
    slug: 'sierra-de-tramuntana',
    image: 'd_tramuntana',
    elevation: 18,
  },
  {
    name: 'Parque Natural de Somiedo',
    kinds: 'Valle · Parque natural / nacional',
    slug: 'parque-natural-de-somiedo',
    image: 'd_somiedo',
    elevation: 27,
  },
];

export const DESTINATION_TYPES: DestinationType[] = [
  { name: 'Montaña', slug: 'montana' },
  { name: 'Parque natural / nacional', slug: 'parque-natural-nacional' },
  { name: 'Zona rural', slug: 'zona-rural' },
  { name: 'Región escénica / singular', slug: 'region-escenica-singular' },
  { name: 'Costa', slug: 'costa' },
  { name: 'Río o lago', slug: 'rio-o-lago' },
  { name: 'Valle', slug: 'valle' },
  { name: 'Zona monumental / histórica', slug: 'zona-monumental-historica' },
  { name: 'Ciudad', slug: 'ciudad' },
  { name: 'Isla', slug: 'isla' },
];

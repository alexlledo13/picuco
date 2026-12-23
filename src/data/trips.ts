import type { Trip } from './types';

const opts = (pairs: [string, string][]) => pairs.map(([label, nights]) => ({ label, nights }));

export const TRIPS: Trip[] = [
  {
    kicker: 'Camp · Cantabria',
    title: 'Surf camps en Cantabria',
    options: opts([
      ['Surf camp Somo · Acampada clásica desde 1991', '7 noches'],
      ['Surf camp Berria · Inmersión para chicos y chicas de 10 a 17 años', '6 noches'],
      ['Surf camp Berria · Pensión completa para adultos y familias', '6 noches'],
      ['y 3 opciones más', '2 a 7 noches'],
    ]),
    price: '385 €',
    path: 'camps/surf-camps-cantabria/',
    image: 'v_surf',
    background: '#366B7E',
    foreground: '#fff',
  },
  {
    kicker: 'Travesía · Asturias',
    title: 'Anillo de Picos de Europa',
    options: opts([
      ['El Anillo de Picos · Vindio · 4 días por el Macizo Occidental', '3 noches'],
      ['El Anillo de Picos · Tres Macizos · 7 días por los tres macizos', '6 noches'],
      ['El Anillo de Picos · Extrem · 9 días por los 3 macizos completos', '8 noches'],
      ['y 1 opción más', '3 a 8 noches'],
    ]),
    price: '545 €',
    path: 'travesias-expediciones/anillo-picos/',
    image: 'v_anillo',
    background: '#F7D1B3',
    foreground: '#212121',
  },
  {
    kicker: 'Escapada · Berga',
    title: 'Berguedà en familia',
    options: opts([
      ['Aventura en el Pedraforca con peques', '2 noches'],
      ['Berguedà clásico en familia: trenes, fuentes y un jardín de Gaudí', '2 noches'],
      ['Berguedà para familias con adolescentes', '2 noches'],
    ]),
    nights: '2 a 3 noches',
    price: '140 €',
    path: 'escapadas/bergueda-en-familia/',
    image: 'v_bergueda',
    background: '#87AB3E',
    foreground: '#212121',
  },
  {
    kicker: 'Escapada · Anna',
    title: 'La Canal de Navarrés: cascadas y piscinas naturales',
    options: opts([
      ['El agua de la Canal de Navarrés en familia', '1 noche'],
      ['Aventura activa en la Canal de Navarrés', '1 noche'],
      ['Despedida de aventura en la Canal de Navarrés', '1 noche'],
      ['y 2 opciones más', '1 a 2 noches'],
    ]),
    price: '50 €',
    path: 'escapadas/la-canal-de-navarres/',
    image: 'v_navarres',
    background: '#212121',
    foreground: '#fff',
  },
];

export const TRIP_CATEGORIES = [
  { label: 'Escapadas', path: '/trips/escapadas/' },
  { label: 'Travesías y expediciones', path: '/trips/travesias-expediciones/' },
  { label: 'Camps', path: '/trips/camps/' },
  { label: 'Todos los viajes', path: '/trips/' },
];

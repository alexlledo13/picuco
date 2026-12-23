import type { MenuItem, SocialLink } from './types';

// Fotos verticales (560×996): el panel del menú es alto y estrecho,
// así que una foto apaisada se ampliaría demasiado y se vería pixelada.
export const MENU: MenuItem[] = [
  { label: 'Experiencias', href: '#experiencias', image: 'd_gaitanes' },
  { label: 'Viajes', href: '#viajes', image: 'd_aran' },
  { label: 'Destinos', href: '#destinos', image: 'd_picos' },
  { label: 'Qué hacer en', href: '#zonas', image: 'd_cies' },
  { label: 'Blog', href: '#guias', image: 'd_somiedo' },
  { label: 'Tarjeta regalo', href: '#regalo', image: 'd_tramuntana' },
];

export const SOCIAL: SocialLink[] = [
  { label: 'Instagram', href: 'https://instagram.com/picuco_com' },
  { label: 'Facebook', href: 'https://www.facebook.com/picuco.es/' },
  { label: 'X', href: 'https://x.com/picuco_es' },
  { label: 'TikTok', href: 'https://tiktok.com/@picuco.es' },
  { label: 'WhatsApp', href: 'https://wa.me/34672566677' },
];

export const FOOTER_LINKS: { title: string; links: { label: string; path: string }[] }[] = [
  {
    title: 'Explorar',
    links: [
      { label: 'Experiencias', path: '/activities/' },
      { label: 'Viajes', path: '/trips/' },
      { label: 'Destinos', path: '/regions/' },
      { label: 'Temáticas', path: '/themes/' },
      { label: 'Qué hacer en', path: '/what-in/' },
    ],
  },
  {
    title: 'Compañía',
    links: [
      { label: 'Sobre Picuco', path: '/about' },
      { label: 'Blog', path: '/blog/' },
      { label: 'Contacto', path: '/contact' },
      { label: 'Picuco Pro', path: '/profesionales/' },
    ],
  },
];

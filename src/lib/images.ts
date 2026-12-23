import type { ImageMetadata } from 'astro';

/**
 * Registro de fotos: cada archivo de src/assets/img se referencia por su nombre
 * (sin extensión). Si una clave no existe, el build falla: nunca se publica una
 * imagen rota.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '/src/assets/img/*.{webp,jpg,jpeg,png,avif}',
  {
    eager: true,
  },
);

const registry = new Map<string, ImageMetadata>(
  Object.entries(files).map(([path, mod]) => [
    path
      .split('/')
      .pop()!
      .replace(/\.\w+$/, ''),
    mod.default,
  ]),
);

export function getImage(key: string): ImageMetadata {
  const img = registry.get(key);
  if (!img) {
    throw new Error(
      `[images] No existe "src/assets/img/${key}.*". Disponibles: ${[...registry.keys()].join(', ')}`,
    );
  }
  return img;
}

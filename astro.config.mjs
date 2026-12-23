// @ts-check
import { defineConfig } from 'astro/config';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // URL pública del despliegue (Netlify). Se usa para canonical y Open Graph.
  site: process.env.URL ?? 'http://localhost:4321',
  output: 'static',
  trailingSlash: 'ignore',
  build: {
    // CSS pequeño en línea; el resto como archivo con hash (cacheable).
    inlineStylesheets: 'auto',
  },
  image: {
    // Las fotos ya llegan en webp; sharp genera las variantes de srcset.
    service: { entrypoint: 'astro/assets/services/sharp' },
  },
  devToolbar: { enabled: false },
});

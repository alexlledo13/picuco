# Picuco · Concepto de rediseño no oficial

Una sola página con forma de día de ruta: amanece en el hero y termina de noche en la misma cima.
Está hecha con **Astro + TypeScript** y se genera como **sitio estático**, listo para Netlify.

> Concepto no oficial, sin relación con Picuco. Textos, fotos y logo pertenecen a Picuco y proceden
> de su web pública. La página lleva `noindex` (meta, cabecera y `robots.txt`).

## Requisitos

- Node.js ≥ 22.12 (`.nvmrc` → 22)
- npm

## Scripts

| Comando            | Qué hace                                                               |
| ------------------ | ---------------------------------------------------------------------- |
| `npm run dev`      | Servidor de desarrollo con recarga en caliente (http://localhost:4321) |
| `npm run build`    | Comprueba tipos (`astro check`) y genera `dist/`                       |
| `npm run preview`  | Sirve `dist/` en local, como en producción                             |
| `npm run lint`     | ESLint (TypeScript + Astro)                                            |
| `npm run format`   | Formatea todo con Prettier                                             |
| `npm run validate` | Formato + lint + tipos: lo mismo que debería pasar en CI               |

## Estructura

```
src/
├── pages/index.astro          # La página: compone las secciones en orden de lectura
├── layouts/BaseLayout.astro   # <head>, SEO, precarga de fuentes y script principal
├── components/
│   ├── layout/                # Loader, Header, Menu, Footer
│   ├── sections/              # Una sección por archivo: Hero, Pillars, Destinations…
│   └── ui/                    # Piezas reutilizables: Img, Icon, Logo, SplitTitle, botones
├── data/                      # TODO el contenido, tipado (types.ts)
├── config/site.ts             # Nombre, URL del catálogo, email, color de tema…
├── lib/                       # Utilidades de build: enlaces, registro de imágenes, texto
├── styles/
│   ├── global.css             # Entrada: fuentes, tokens, base y escena
│   ├── tokens.css             # Colores, tipografías, espaciados y curvas de la marca
│   └── sections/*.css         # Una hoja por sección (con sus reglas móviles al final)
├── scripts/
│   ├── main.ts                # Punto de entrada: registra cada funcionalidad
│   ├── core/                  # Bucle rAF único, scroll suave, puntero, resize, helpers
│   └── features/              # Un módulo por comportamiento (menú, buscador, destinos…)
└── assets/
    ├── img/                   # Fotos (webp). Se referencian por nombre: <Img name="peak" />
    └── fonts/                 # Poppins, Montserrat e Inter (woff2, autoalojadas)
```

### Decisiones

- **HTML generado en build.** Todo el contenido (destinos, actividades, viajes…) se renderiza en el
  servidor a partir de `src/data`, así que llega en el HTML: SEO, accesibilidad y sin parpadeos.
  El JS solo añade comportamiento.
- **Un único `requestAnimationFrame`.** `core/loop.ts` ejecuta en cada fotograma el scroll suave,
  el puntero suavizado y las tareas registradas por cada sección, en orden.
- **Módulos tolerantes.** Cada `init*()` devuelve `undefined` si su sección no está en la página:
  quitar una sección del HTML no rompe el JS.
- **Imágenes con `astro:assets`.** Nombre con hash, dimensiones explícitas (sin saltos de layout),
  `srcset` en las fotos grandes y carga diferida fuera del hero. Si una clave de imagen no existe,
  el build falla.
- **Cascada CSS controlada.** El orden de imports en `pages/index.astro` es el orden de la cascada:
  primero tokens y base, después cada sección.
- **Accesibilidad.** Enlace para saltar al contenido, menú modal con `inert` y gestión del foco,
  buscador como combobox ARIA y respeto de `prefers-reduced-motion`.

## Tareas habituales

**Cambiar textos, enlaces o precios** → edita el archivo de `src/data/` correspondiente.
TypeScript avisa si falta un campo.

**Añadir una foto** → déjala en `src/assets/img/mi-foto.webp` y úsala con
`<Img name="mi-foto" alt="…" />` o como `image: 'mi-foto'` en los datos.

**Añadir una sección**

1. Crea `src/components/sections/MiSeccion.astro` e importa en él su hoja
   `@/styles/sections/mi-seccion.css`.
2. Añádela en `src/pages/index.astro` en su sitio (import y uso).
3. Si necesita comportamiento, crea `src/scripts/features/mi-seccion.ts` con un `initMiSeccion()`
   y regístralo en `src/scripts/main.ts` (como interacción, tarea por fotograma o medición).
4. Ponle `data-tono="claro"` o `data-tono="foto"` para que la cabecera cambie de color encima.

**Colores y tipografías** → `src/styles/tokens.css`.

## Despliegue en Netlify

La configuración está en `netlify.toml` (build `npm run build`, publica `dist/`, Node 22, caché
inmutable para `/_astro/*` y cabeceras de seguridad).

1. Sube el proyecto a un repositorio (GitHub, GitLab…).
2. En Netlify: **Add new site → Import an existing project** y elige el repositorio.
   Netlify lee `netlify.toml`; no hay que tocar nada más.

Alternativa sin repositorio, con la CLI:

```sh
npm run build
npx netlify-cli deploy --dir=dist          # borrador
npx netlify-cli deploy --dir=dist --prod   # producción
```

Netlify expone la URL pública en `process.env.URL`; `astro.config.mjs` la usa para la URL canónica.

## Notas

- **Astro 6.** Astro 7 pide Node ≥ 22.23.4. Las alertas de `npm audit` sobre `astro` solo se
  corrigen en Astro 7 y afectan a atributos con spread construidos con entrada del usuario y a
  islas hidratadas, cosas que este sitio estático no tiene. Para actualizar: sube Node y ejecuta
  `npm i astro@latest`.
- **`astro check`.** El language-server está fijado a 2.16.3 (`overrides` en `package.json`)
  porque la 2.17 falla al cargar su conversor wasm. Cuando se corrija, quita el override.
- **Original.** `index.original.html` es la versión de un solo archivo (fotos y fuentes en base64)
  de la que sale este proyecto. Solo sirve de referencia: no forma parte del build.

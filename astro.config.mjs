// @ts-check
import { defineConfig } from 'astro/config';

import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // Cambiar por el dominio final: lo usan el sitemap y las URLs absolutas de
  // Open Graph (la vista previa al compartir el link).
  site: 'https://portfolio-meg-lake.vercel.app',
  integrations: [react(), mdx(), sitemap()],
  // Inglés por defecto, sin prefijo (/about/); español bajo /es/
  // (/es/sobre-mi/). Las rutas traducidas están en src/i18n/rutas.ts.
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: { prefixDefaultLocale: false },
  },
  // Precarga las páginas al pasar el mouse por un link: las transiciones se
  // sienten instantáneas.
  prefetch: { prefetchAll: true },
  vite: {
    plugins: [tailwindcss()],
  },
});

/// <reference types="vitest/config" />
import { getViteConfig } from 'astro/config';

/**
 * Config de los tests, aparte de la de Astro.
 *
 * `getViteConfig` hereda la config de Vite que arma Astro (alias, plugins), así
 * que los tests resuelven los imports igual que el build. Los tests de islas
 * React declaran `// @vitest-environment happy-dom` en la primera línea.
 */
export default getViteConfig({
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      include: ['src/**/*.{ts,tsx}'],
      exclude: ['src/**/*.test.{ts,tsx}'],
    },
  },
});

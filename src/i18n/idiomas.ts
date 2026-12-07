/**
 * Idiomas del sitio. El inglés es el idioma por defecto (va sin prefijo en la
 * URL); el español vive bajo `/es/`. Tiene que coincidir con `i18n` en
 * `astro.config.mjs`.
 */
export const idiomas = ['en', 'es'] as const;

export type Idioma = (typeof idiomas)[number];

export const idiomaPorDefecto: Idioma = 'en';

/** Para `og:locale`. */
export const localeOg: Record<Idioma, string> = {
  en: 'en_US',
  es: 'es_AR',
};

/** Cómo se nombra cada idioma en su propio idioma (para el selector). */
export const nombreIdioma: Record<Idioma, string> = {
  en: 'English',
  es: 'Español',
};

export function esIdioma(valor: unknown): valor is Idioma {
  return idiomas.includes(valor as Idioma);
}

export function otroIdioma(lang: Idioma): Idioma {
  return lang === 'en' ? 'es' : 'en';
}

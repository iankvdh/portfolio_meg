import { idiomas, type Idioma } from './idiomas';

/**
 * El sitio es una sola página por idioma: `/` (inglés) y `/es/` (español).
 * Las secciones se alcanzan con anclas, iguales en los dos idiomas.
 */
const inicio: Record<Idioma, string> = { en: '/', es: '/es/' };

export const secciones = ['work', 'about', 'experience', 'contact'] as const;

export type Seccion = (typeof secciones)[number];

/** URL de la página de un idioma. */
export function ruta(lang: Idioma): string {
  return inicio[lang];
}

/** URL de una sección: `/es/#work`. */
export function ancla(seccion: Seccion, lang: Idioma): string {
  return `${inicio[lang]}#${seccion}`;
}

/** Siempre con barra final, que es como Astro genera las páginas. */
function normalizar(pathname: string): string {
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** Idioma de una URL: todo lo que está bajo `/es/` es español. */
export function idiomaDeUrl(pathname: string): Idioma {
  return normalizar(pathname).startsWith('/es/') ? 'es' : 'en';
}

/** Si la URL es la página de algún idioma (y no, por ejemplo, la 404). */
export function esPaginaDeIdioma(pathname: string): boolean {
  const path = normalizar(pathname);
  return idiomas.some((lang) => inicio[lang] === path);
}

/**
 * La misma página en otro idioma. Como hay una sola página, siempre es la de
 * ese idioma (también desde la 404).
 */
export function urlEquivalente(_pathname: string, lang: Idioma): string {
  return ruta(lang);
}

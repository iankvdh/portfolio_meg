import { idiomas, type Idioma } from './idiomas';

/**
 * Rutas traducidas. Cada página existe en los dos idiomas con su propia URL;
 * el selector de idioma y los `hreflang` usan este mapa para encontrar la
 * página equivalente. Los slugs de las colecciones son iguales en los dos.
 */
const rutas = {
  inicio: { en: '/', es: '/es/' },
  coleccion: { en: '/collections/', es: '/es/colecciones/' },
  sobre: { en: '/about/', es: '/es/sobre-mi/' },
  contacto: { en: '/contact/', es: '/es/contacto/' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type NombreRuta = keyof typeof rutas;

/** URL de una página en un idioma. `coleccion` necesita el slug. */
export function ruta(nombre: NombreRuta, lang: Idioma, slug?: string): string {
  const base = rutas[nombre][lang];
  if (nombre !== 'coleccion') return base;
  if (!slug) throw new Error('La ruta "coleccion" necesita un slug');
  return `${base}${slug}/`;
}

/** Siempre con barra final, que es como Astro genera las páginas. */
function normalizar(pathname: string): string {
  return pathname.endsWith('/') ? pathname : `${pathname}/`;
}

/** Idioma de una URL: todo lo que está bajo `/es/` es español. */
export function idiomaDeUrl(pathname: string): Idioma {
  return normalizar(pathname).startsWith('/es/') ? 'es' : 'en';
}

/** Qué página es una URL, o `null` si no está en el mapa (por ejemplo, 404). */
export function identificarRuta(
  pathname: string,
): { nombre: NombreRuta; lang: Idioma; slug?: string } | null {
  const path = normalizar(pathname);
  for (const lang of idiomas) {
    for (const nombre of Object.keys(rutas) as NombreRuta[]) {
      const base = rutas[nombre][lang];
      if (nombre === 'coleccion') {
        const slug = path.startsWith(base) ? path.slice(base.length, -1) : '';
        if (slug && !slug.includes('/')) return { nombre, lang, slug };
      } else if (path === base) {
        return { nombre, lang };
      }
    }
  }
  return null;
}

/**
 * La misma página en otro idioma. Si la URL no se reconoce, devuelve el
 * inicio de ese idioma.
 */
export function urlEquivalente(pathname: string, lang: Idioma): string {
  const actual = identificarRuta(pathname);
  if (!actual) return ruta('inicio', lang);
  return ruta(actual.nombre, lang, actual.slug);
}

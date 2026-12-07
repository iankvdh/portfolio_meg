import type { Idioma } from '../i18n/idiomas';

/**
 * El contenido guarda cada texto dos veces, en campos planos: `titulo`
 * (español) y `tituloEn` (inglés). Así el esquema sigue siendo simple para
 * pasarlo a Keystatic.
 */
type Traducible<K extends string> = { [P in K]: string } & {
  [P in `${K}En`]: string;
};

/** `traducir(coleccion.data, 'titulo', lang)` */
export function traducir<K extends string>(
  data: Traducible<K>,
  campo: K,
  lang: Idioma,
): string {
  // TS no resuelve el índice `${K}En` a `string` aunque el tipo lo garantice.
  return (lang === 'en' ? data[`${campo}En`] : data[campo]) as string;
}

/** Igual que `traducir`, para campos opcionales. */
export function traducirOpcional<K extends string>(
  data: Partial<Traducible<K>>,
  campo: K,
  lang: Idioma,
): string | undefined {
  return (lang === 'en' ? data[`${campo}En`] : data[campo]) as
    string | undefined;
}

/** Separa un texto largo en párrafos (los separa una línea en blanco). */
export function parrafos(texto: string): string[] {
  return texto
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s+/g, ' ').trim())
    .filter(Boolean);
}

/** "2023 – 2025", "2025 – Present" o sólo "2021". */
export function periodo(
  desde: number,
  hasta: number | undefined,
  actualidad: string,
): string {
  if (hasta === desde) return String(desde);
  return `${desde} – ${hasta ?? actualidad}`;
}

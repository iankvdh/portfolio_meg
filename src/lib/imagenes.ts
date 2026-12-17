import type { ImageMetadata } from 'astro';
import { getImage } from 'astro:assets';
import type { Idioma } from '../i18n/idiomas';
import { traducir } from './localizar';

/**
 * Como `contenido.ts`, depende de Astro (`astro:assets`): no tiene tests
 * propios, lo cubre el build.
 */

type Foto = { imagen: ImageMetadata; alt: string; altEn: string };

/**
 * Suma a cada foto su `alt` en el idioma de la página y la versión grande
 * (WebP, hasta `ancho` px) que abre el visor.
 */
export async function conGrande<T extends Foto>(
  fotos: T[],
  ancho: number,
  lang: Idioma,
) {
  return Promise.all(
    fotos.map(async (foto) => {
      const grande = await getImage({
        src: foto.imagen,
        width: Math.min(ancho, foto.imagen.width),
        format: 'webp',
      });
      return { ...foto, alt: traducir(foto, 'alt', lang), grande: grande.src };
    }),
  );
}

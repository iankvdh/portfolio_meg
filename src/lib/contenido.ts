import { getCollection, getEntry } from 'astro:content';
import type { ClaveUi } from '../i18n/ui';
import { ordenarColecciones } from './colecciones';

/**
 * Lecturas de contenido que usan varias páginas. A diferencia del resto de
 * `src/lib/`, depende de `astro:content`, así que no tiene tests propios: lo
 * cubre el build.
 */

export async function getColecciones() {
  return ordenarColecciones(await getCollection('colecciones'));
}

export async function getPerfil() {
  const perfil = await getEntry('perfil', 'meggie');
  if (!perfil) throw new Error('Falta la entrada "meggie" en perfil.yaml');
  return perfil.data;
}

export async function getExperiencia() {
  const items = await getCollection('experiencia');
  return items.map((i) => i.data).sort((a, b) => a.orden - b.orden);
}

export async function getFormacion() {
  const items = await getCollection('formacion');
  return items.map((i) => i.data).sort((a, b) => a.orden - b.orden);
}

type Contacto = { email?: string; instagram?: string; linkedin?: string };

/** Links de contacto que estén cargados, en orden: mail, Instagram, LinkedIn. */
export function linksDeContacto(
  perfil: Contacto,
  tr: (clave: ClaveUi) => string,
) {
  const links: { etiqueta: string; href: string; externo: boolean }[] = [];
  if (perfil.email)
    links.push({
      etiqueta: tr('contacto.email'),
      href: `mailto:${perfil.email}`,
      externo: false,
    });
  if (perfil.instagram)
    links.push({
      etiqueta: tr('contacto.instagram'),
      href: perfil.instagram,
      externo: true,
    });
  if (perfil.linkedin)
    links.push({
      etiqueta: tr('contacto.linkedin'),
      href: perfil.linkedin,
      externo: true,
    });
  return links;
}

/**
 * `getStaticPaths` de las páginas de colección (iguales en los dos idiomas):
 * cada una recibe también la siguiente, para el link del final.
 */
export async function pathsColecciones() {
  const colecciones = await getColecciones();
  return colecciones.map((coleccion, i) => ({
    params: { slug: coleccion.id },
    props: {
      coleccion,
      siguiente: colecciones[(i + 1) % colecciones.length],
    },
  }));
}

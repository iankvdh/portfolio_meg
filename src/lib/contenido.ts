import { getCollection, getEntry } from 'astro:content';
import type { ClaveUi } from '../i18n/ui';
import { ordenarMarcas } from './marcas';

/**
 * Lecturas de contenido que usan varias páginas. A diferencia del resto de
 * `src/lib/`, depende de `astro:content`, así que no tiene tests propios: lo
 * cubre el build.
 */

export async function getMarcas() {
  return ordenarMarcas(await getCollection('marcas'));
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

type Contacto = {
  email?: string | undefined;
  instagram?: string | undefined;
  linkedin?: string | undefined;
  behance?: string | undefined;
};

/** Links de contacto que estén cargados, en orden: mail, LinkedIn, Behance, Instagram. */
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
  if (perfil.linkedin)
    links.push({
      etiqueta: tr('contacto.linkedin'),
      href: perfil.linkedin,
      externo: true,
    });
  if (perfil.behance)
    links.push({
      etiqueta: tr('contacto.behance'),
      href: perfil.behance,
      externo: true,
    });
  if (perfil.instagram)
    links.push({
      etiqueta: tr('contacto.instagram'),
      href: perfil.instagram,
      externo: true,
    });
  return links;
}

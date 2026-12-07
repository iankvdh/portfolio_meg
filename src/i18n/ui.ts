import type { Idioma } from './idiomas';

/**
 * Textos de la interfaz (navegación, botones, etiquetas). El contenido
 * editable (colecciones, CV) no va acá sino en `src/content/`, con campos
 * `campo` (español) y `campoEn` (inglés).
 *
 * Ningún texto visible se escribe directo en un componente: va acá.
 */
const en = {
  'meta.descripcion': 'Portfolio of Meggie von der Heyde, fashion designer.',
  'a11y.saltar': 'Skip to content',
  'nav.principal': 'Main navigation',
  'nav.trabajos': 'Work',
  'nav.sobre': 'About',
  'nav.contacto': 'Contact',
  'nav.cerrar': 'Close',
  'nav.menu': 'Menu',
  'idioma.selector': 'Language',
  'inicio.trabajos': 'Selected work',
  'inicio.verColeccion': 'View collection',
  'coleccion.volver': 'Back to work',
  'coleccion.galeria': 'Gallery',
  'coleccion.siguiente': 'Next collection',
  'sobre.titulo': 'About',
  'sobre.experiencia': 'Experience',
  'sobre.formacion': 'Education',
  'sobre.herramientas': 'Tools',
  'sobre.idiomas': 'Languages',
  'sobre.descargarCv': 'Download CV (PDF)',
  'sobre.actualidad': 'Present',
  'nivel.basico': 'Basic',
  'nivel.intermedio': 'Intermediate',
  'nivel.avanzado': 'Advanced',
  'contacto.titulo': 'Contact',
  'contacto.intro':
    'For collaborations, design projects or just to say hello, write to me.',
  'contacto.email': 'Email',
  'contacto.instagram': 'Instagram',
  'contacto.linkedin': 'LinkedIn',
  'pie.derechos': 'All rights reserved.',
  '404.titulo': 'Page not found',
  '404.texto': 'The page you are looking for does not exist or was moved.',
  '404.volver': 'Back to home',
} satisfies Record<string, string>;

export type ClaveUi = keyof typeof en;

const es: Record<ClaveUi, string> = {
  'meta.descripcion':
    'Portfolio de Meggie von der Heyde, diseñadora de indumentaria.',
  'a11y.saltar': 'Saltar al contenido',
  'nav.principal': 'Navegación principal',
  'nav.trabajos': 'Trabajos',
  'nav.sobre': 'Sobre mí',
  'nav.contacto': 'Contacto',
  'nav.cerrar': 'Cerrar',
  'nav.menu': 'Menú',
  'idioma.selector': 'Idioma',
  'inicio.trabajos': 'Trabajos seleccionados',
  'inicio.verColeccion': 'Ver colección',
  'coleccion.volver': 'Volver a trabajos',
  'coleccion.galeria': 'Galería',
  'coleccion.siguiente': 'Siguiente colección',
  'sobre.titulo': 'Sobre mí',
  'sobre.experiencia': 'Experiencia',
  'sobre.formacion': 'Formación',
  'sobre.herramientas': 'Herramientas',
  'sobre.idiomas': 'Idiomas',
  'sobre.descargarCv': 'Descargar CV (PDF)',
  'sobre.actualidad': 'Actualidad',
  'nivel.basico': 'Básico',
  'nivel.intermedio': 'Intermedio',
  'nivel.avanzado': 'Avanzado',
  'contacto.titulo': 'Contacto',
  'contacto.intro':
    'Para colaboraciones, proyectos de diseño o simplemente para saludar, escribime.',
  'contacto.email': 'Mail',
  'contacto.instagram': 'Instagram',
  'contacto.linkedin': 'LinkedIn',
  'pie.derechos': 'Todos los derechos reservados.',
  '404.titulo': 'Página no encontrada',
  '404.texto': 'La página que buscás no existe o se movió.',
  '404.volver': 'Volver al inicio',
};

export const ui: Record<Idioma, Record<ClaveUi, string>> = { en, es };

/** `const tr = t(lang); tr('nav.sobre')` */
export function t(lang: Idioma): (clave: ClaveUi) => string {
  return (clave) => ui[lang][clave];
}

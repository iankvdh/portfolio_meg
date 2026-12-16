import type { Idioma } from './idiomas';

/**
 * Textos de la interfaz (navegación, títulos de sección, botones). El
 * contenido editable (marcas, CV) no va acá sino en `src/content/`, con
 * campos `campo` (español) y `campoEn` (inglés).
 *
 * Ningún texto visible se escribe directo en un componente: va acá.
 * Los títulos van en minúscula y marcan entre asteriscos la palabra que va
 * en itálica (`selected *work*`); los arma `destacar()` de `src/lib/`.
 */
const en = {
  'meta.descripcion':
    'Portfolio of Meggie von der Heyde, fashion & textile designer: sportswear, underwear and tech packs.',
  'a11y.saltar': 'Skip to content',
  'nav.principal': 'Main navigation',
  'nav.trabajos': 'Work',
  'nav.sobre': 'About',
  'nav.experiencia': 'Experience',
  'nav.contacto': 'Contact',
  'nav.cerrar': 'Close',
  'nav.menu': 'Menu',
  'idioma.selector': 'Language',
  'hero.etiqueta': 'Portfolio',
  'hero.formacion': 'FADU · UBA · 2021',
  'hero.bajar': 'Scroll to explore',
  'hero.cinta':
    'sportswear · underwear · tech packs · print design · product development',
  'trabajos.titulo': 'selected *work*',
  'trabajos.intro': 'Brands I have worked with, from sportswear to underwear.',
  'trabajos.fichas': 'tech *packs*',
  'trabajos.fichasIntro':
    'Technical sheets for production: measurements, trims, artwork placement and sample corrections.',
  'trabajos.deslizar': 'Swipe to see more',
  'trabajos.ver': 'view',
  'trabajos.ampliar': 'Enlarge photo',
  'visor.titulo': 'Photo viewer',
  'visor.cerrar': 'Close',
  'visor.anterior': 'Previous photo',
  'visor.siguiente': 'Next photo',
  'sobre.titulo': 'about *me*',
  'sobre.herramientas': 'Tools',
  'sobre.idiomas': 'Languages',
  'nivel.basico': 'Basic',
  'nivel.intermedio': 'Intermediate',
  'nivel.avanzado': 'Advanced',
  'experiencia.titulo': 'professional *background*',
  'experiencia.laboral': 'Work experience',
  'experiencia.formacion': 'Education',
  'experiencia.actualidad': 'Present',
  'experiencia.descargarCv': 'Download CV (PDF)',
  'contacto.titulo': "let's work *together*",
  'contacto.intro':
    'Open to new projects and positions in fashion and textile design.',
  'contacto.boton': 'Write to me',
  'contacto.email': 'Email',
  'contacto.instagram': 'Instagram',
  'contacto.linkedin': 'LinkedIn',
  'contacto.behance': 'Behance',
  'pie.derechos': 'All rights reserved.',
  '404.titulo': 'Page not found',
  '404.texto': 'The page you are looking for does not exist or was moved.',
  '404.volver': 'Back to home',
} satisfies Record<string, string>;

export type ClaveUi = keyof typeof en;

const es: Record<ClaveUi, string> = {
  'meta.descripcion':
    'Portfolio de Meggie von der Heyde, diseñadora de indumentaria y textil: sportswear, ropa interior y fichas técnicas.',
  'a11y.saltar': 'Saltar al contenido',
  'nav.principal': 'Navegación principal',
  'nav.trabajos': 'Trabajos',
  'nav.sobre': 'Sobre mí',
  'nav.experiencia': 'Experiencia',
  'nav.contacto': 'Contacto',
  'nav.cerrar': 'Cerrar',
  'nav.menu': 'Menú',
  'idioma.selector': 'Idioma',
  'hero.etiqueta': 'Portfolio',
  'hero.formacion': 'FADU · UBA · 2021',
  'hero.bajar': 'Deslizá para ver',
  'hero.cinta':
    'sportswear · ropa interior · fichas técnicas · diseño de estampas · desarrollo de producto',
  'trabajos.titulo': 'trabajos *seleccionados*',
  'trabajos.intro':
    'Marcas con las que trabajé, del sportswear a la ropa interior.',
  'trabajos.fichas': 'fichas *técnicas*',
  'trabajos.fichasIntro':
    'Fichas técnicas para producción: medidas, avíos, ubicación de artes y correcciones de muestras.',
  'trabajos.deslizar': 'Deslizá para ver más',
  'trabajos.ver': 'ver',
  'trabajos.ampliar': 'Ampliar foto',
  'visor.titulo': 'Visor de fotos',
  'visor.cerrar': 'Cerrar',
  'visor.anterior': 'Foto anterior',
  'visor.siguiente': 'Foto siguiente',
  'sobre.titulo': 'sobre *mí*',
  'sobre.herramientas': 'Herramientas',
  'sobre.idiomas': 'Idiomas',
  'nivel.basico': 'Básico',
  'nivel.intermedio': 'Intermedio',
  'nivel.avanzado': 'Avanzado',
  'experiencia.titulo': 'experiencia *profesional*',
  'experiencia.laboral': 'Experiencia laboral',
  'experiencia.formacion': 'Formación',
  'experiencia.actualidad': 'Actualidad',
  'experiencia.descargarCv': 'Descargar CV (PDF)',
  'contacto.titulo': 'trabajemos *juntos*',
  'contacto.intro':
    'Abierta a nuevos proyectos y puestos en diseño de indumentaria y textil.',
  'contacto.boton': 'Escribime',
  'contacto.email': 'Mail',
  'contacto.instagram': 'Instagram',
  'contacto.linkedin': 'LinkedIn',
  'contacto.behance': 'Behance',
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

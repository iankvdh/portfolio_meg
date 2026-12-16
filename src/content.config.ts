import { defineCollection } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Modelo de contenido del portfolio.
 *
 * Es plano y simple a propósito: cuando la diseñadora tenga que editar sola,
 * este mismo esquema se copia a Keystatic (CMS sobre git) sin migrar datos.
 *
 * Bilingüe con campos planos: `campo` en español y `campoEn` en inglés. Los
 * dos son obligatorios, así que si falta una traducción el build falla en
 * lugar de mostrar una página a medias. Las imágenes se comparten.
 */

const texto = z.string().min(1);

/**
 * Un bloque por marca en "Selected work". Empresa, puesto y años son
 * opcionales: sólo se cargan si están confirmados (en Playboy e Yvette,
 * todavía no).
 */
const marcas = defineCollection({
  // Las rutas de imágenes son relativas al archivo .md.
  loader: glob({ pattern: '**/*.md', base: './src/content/marcas' }),
  schema: ({ image }) => {
    const foto = z.object({ imagen: image(), alt: texto, altEn: texto });
    return z.object({
      nombre: texto,
      categoria: texto,
      categoriaEn: texto,
      empresa: z.string().optional(),
      puesto: z.string().optional(),
      puestoEn: z.string().optional(),
      desde: z.number().int().min(2000).max(2100).optional(),
      hasta: z.number().int().min(2000).max(2100).optional(),
      /** Una o dos líneas. */
      descripcion: texto,
      descripcionEn: texto,
      /** Las tres primeras de la primera marca también van en la portada. */
      fotos: z.array(foto).min(1),
      /** Fichas técnicas: se muestran abajo del bloque. */
      fichas: z.array(foto).default([]),
      /** Menor = aparece antes. */
      orden: z.number().int(),
    });
  },
});

/** Años del CV: sin `hasta` significa "hasta hoy". */
const periodo = {
  desde: z.number().int().min(1990).max(2100),
  hasta: z.number().int().min(1990).max(2100).optional(),
  orden: z.number().int(),
};

const experiencia = defineCollection({
  loader: file('src/content/cv/experiencia.yaml'),
  schema: z.object({
    ...periodo,
    empresa: texto,
    puesto: texto,
    puestoEn: texto,
    descripcion: z.string().optional(),
    descripcionEn: z.string().optional(),
  }),
});

const formacion = defineCollection({
  loader: file('src/content/cv/formacion.yaml'),
  schema: z.object({
    ...periodo,
    institucion: texto,
    institucionEn: texto,
    titulo: texto,
    tituloEn: texto,
  }),
});

/** Una sola entrada (`id: meggie`) con los datos personales y de contacto. */
const perfil = defineCollection({
  loader: file('src/content/cv/perfil.yaml'),
  schema: z.object({
    rol: texto,
    rolEn: texto,
    /** Una línea para la portada. */
    resumen: texto,
    resumenEn: texto,
    bio: texto,
    bioEn: texto,
    herramientas: z.array(
      z.object({
        nombre: texto,
        nivel: z.enum(['basico', 'intermedio', 'avanzado']).optional(),
      }),
    ),
    idiomas: z.array(
      z.object({
        idioma: texto,
        idiomaEn: texto,
        nivel: texto,
        nivelEn: texto,
      }),
    ),
    // Contacto: lo que no esté cargado no se muestra.
    email: z.email().optional(),
    instagram: z.url().optional(),
    behance: z.url().optional(),
    linkedin: z.url().optional(),
    /** PDF del CV dentro de `public/` (por ejemplo `/cv/cv-es.pdf`). Sin ruta no hay botón. */
    cvPdf: z.string().startsWith('/').optional(),
    cvPdfEn: z.string().startsWith('/').optional(),
  }),
});

export const collections = { marcas, experiencia, formacion, perfil };

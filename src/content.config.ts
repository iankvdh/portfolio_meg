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

const colecciones = defineCollection({
  // Las rutas de imágenes son relativas al archivo .md.
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/colecciones' }),
  schema: ({ image }) =>
    z.object({
      titulo: texto,
      tituloEn: texto,
      anio: z.number().int().min(2000).max(2100),
      /** Una o dos líneas: se usa en la grilla y en la vista previa del link. */
      descripcion: texto,
      descripcionEn: texto,
      /** Texto largo de la colección. Los párrafos se separan con una línea en blanco. */
      texto: z.string().default(''),
      textoEn: z.string().default(''),
      portada: image(),
      portadaAlt: texto,
      portadaAltEn: texto,
      galeria: z
        .array(z.object({ imagen: image(), alt: texto, altEn: texto }))
        .default([]),
      /** Créditos de foto, modelo, estilismo. Opcional. */
      creditos: z.string().optional(),
      creditosEn: z.string().optional(),
      /** Menor = aparece antes. Sin orden, van al final por año. */
      orden: z.number().int().optional(),
      destacada: z.boolean().default(false),
    }),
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
    linkedin: z.url().optional(),
    /** PDF del CV dentro de `public/` (por ejemplo `/cv/cv-es.pdf`). Sin ruta no hay botón. */
    cvPdf: z.string().startsWith('/').optional(),
    cvPdfEn: z.string().startsWith('/').optional(),
  }),
});

export const collections = { colecciones, experiencia, formacion, perfil };

import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Modelo de contenido del portfolio.
 *
 * Es plano y simple a propósito: cuando la diseñadora tenga que editar sola,
 * este mismo esquema se copia a Keystatic (CMS sobre git) sin migrar datos.
 * Las rutas de imágenes son relativas al archivo .md.
 */
const colecciones = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/colecciones' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      anio: z.number().int().min(2000).max(2100),
      descripcion: z.string(),
      portada: image(),
      portadaAlt: z.string(),
      galeria: z
        .array(z.object({ imagen: image(), alt: z.string() }))
        .default([]),
      /** Menor = aparece antes. Sin orden, van al final por año. */
      orden: z.number().int().optional(),
      destacada: z.boolean().default(false),
    }),
});

export const collections = { colecciones };

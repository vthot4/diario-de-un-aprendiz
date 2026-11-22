import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CLAVES_CATEGORIA } from './lib/sitio';

const articulos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articulos' }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string(),
      resumen: z.string(),
      fecha: z.coerce.date(),
      actualizado: z.coerce.date().optional(),
      categoria: z.enum(CLAVES_CATEGORIA),
      etiquetas: z.array(z.string()).default([]),
      borrador: z.boolean().default(false),
      imagen: z.object({ src: image(), alt: z.string() }).optional(),
    }),
});

export const collections = { articulos };

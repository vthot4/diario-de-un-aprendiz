export const SITIO = {
  titulo: 'Diario de un aprendiz',
  autor: 'vthot4',
  descripcion: 'Notas de alguien que sigue aprendiendo: ciencia, informática, filosofía y lo que se cruce por el camino.',
  github: 'https://github.com/vthot4',
  portfolio: 'https://vthot4.github.io/',
};

/** Los cajones del diario. La clave va en el frontmatter (`categoria: filosofia`) y en la URL. */
export const CATEGORIAS = {
  ciencia: {
    nombre: 'Ciencia',
    descripcion: 'Física, biología, matemáticas y el resto de maneras de preguntarle cosas al mundo.',
  },
  informatica: {
    nombre: 'Informática',
    descripcion: 'Sistemas, código, algoritmos y lo que aprendo trabajando con máquinas.',
  },
  filosofia: {
    nombre: 'Filosofía',
    descripcion: 'Preguntas que no se resuelven con un experimento. Al menos, de momento.',
  },
  miscelanea: {
    nombre: 'Miscelánea',
    descripcion: 'Lo que no cabe en los otros cajones.',
  },
} as const;

export type Categoria = keyof typeof CATEGORIAS;
export const CLAVES_CATEGORIA = Object.keys(CATEGORIAS) as [Categoria, ...Categoria[]];

export const NAVEGACION = [
  { camino: '/archivo/', texto: 'Archivo' },
  { camino: '/etiquetas/', texto: 'Etiquetas' },
  { camino: '/buscar/', texto: 'Buscar' },
  { camino: '/acerca/', texto: 'Acerca' },
];

const BASE = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Antepone la base del sitio (`/diario-de-un-aprendiz`) a un camino interno. */
export const ruta = (camino: string) => `${BASE}${camino}`;

/** `Teoría de la información` → `teoria-de-la-informacion`. */
export const slug = (texto: string) =>
  texto
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// Las fechas del frontmatter (`2026-11-22`) se leen como medianoche UTC.
const formatoFecha = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const formatoCorto = new Intl.DateTimeFormat('es-ES', { day: '2-digit', month: 'short', timeZone: 'UTC' });

export const fecha = (d: Date) => formatoFecha.format(d);
export const fechaCorta = (d: Date) => formatoCorto.format(d).replace('.', '');
export const fechaISO = (d: Date) => d.toISOString().slice(0, 10);

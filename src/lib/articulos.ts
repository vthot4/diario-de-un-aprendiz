import { getCollection, type CollectionEntry } from 'astro:content';
import { slug } from './sitio';

export type Articulo = CollectionEntry<'articulos'> & {
  /** Orden cronológico desde 1: la «entrada nº» del diario. */
  numero: number;
  minutos: number;
};

const PALABRAS_POR_MINUTO = 220;

const minutosDeLectura = (cuerpo = '') => {
  const texto = cuerpo
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    // Los diagramas en SVG y el resto del HTML en línea no se leen como texto corrido.
    .replace(/<svg[\s\S]*?<\/svg>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`[\]()!-]/g, ' ');
  const palabras = texto.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(palabras / PALABRAS_POR_MINUTO));
};

/** Artículos del más reciente al más antiguo. Los borradores solo aparecen con `npm run dev`. */
export async function articulos(): Promise<Articulo[]> {
  const todos = await getCollection('articulos', ({ data }) => import.meta.env.DEV || !data.borrador);
  return todos
    .sort((a, b) => a.data.fecha.valueOf() - b.data.fecha.valueOf() || a.id.localeCompare(b.id))
    .map((a, i) => ({ ...a, numero: i + 1, minutos: minutosDeLectura(a.body) }))
    .reverse();
}

/** Etiquetas con su número de artículos, de la más usada a la menos. */
export function etiquetas(lista: Articulo[]) {
  const cuenta = new Map<string, { nombre: string; slug: string; total: number }>();
  for (const a of lista) {
    for (const nombre of a.data.etiquetas) {
      const s = slug(nombre);
      const e = cuenta.get(s) ?? { nombre, slug: s, total: 0 };
      e.total++;
      cuenta.set(s, e);
    }
  }
  return [...cuenta.values()].sort((a, b) => b.total - a.total || a.nombre.localeCompare(b.nombre, 'es'));
}

export const numeroEntrada = (n: number) => String(n).padStart(3, '0');

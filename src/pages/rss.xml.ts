import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { articulos } from '../lib/articulos';
import { htmlParaFeed } from '../lib/feed';
import { CATEGORIAS, SITIO, ruta } from '../lib/sitio';

export async function GET(context: APIContext) {
  const lista = await articulos();
  return rss({
    title: SITIO.titulo,
    description: SITIO.descripcion,
    site: new URL(import.meta.env.BASE_URL, context.site),
    trailingSlash: true,
    customData: '<language>es-es</language>',
    items: await Promise.all(lista.map(async (a) => ({
      title: a.data.titulo,
      description: a.data.resumen,
      content: await htmlParaFeed(a, context.site!),
      pubDate: a.data.fecha,
      link: ruta(`/articulos/${a.id}/`),
      categories: [CATEGORIAS[a.data.categoria].nombre, ...a.data.etiquetas],
    }))),
  });
}

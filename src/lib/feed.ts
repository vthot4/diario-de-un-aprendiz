import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkMath from 'remark-math';
import { ruta } from './sitio';
import type { Articulo } from './articulos';

// Mismo Markdown que el sitio, con lo que un lector de feeds no puede mostrar sin nuestro CSS:
// fórmulas solo en MathML, código con colores en línea y notas al final (no al margen).
const procesador = createMarkdownProcessor({
  remarkPlugins: [remarkMath],
  rehypePlugins: [[rehypeKatex, { output: 'mathml' }]],
  remarkRehype: {
    footnoteLabel: 'Notas',
    footnoteBackLabel: (i: number) => `Volver a la llamada ${i + 1}`,
  },
  shikiConfig: { theme: 'vitesse-light' },
});

/** El HTML del artículo para `<content:encoded>`: autocontenido y con las URLs absolutas. */
export async function htmlParaFeed(articulo: Articulo, site: URL | string): Promise<string> {
  const { code } = await (await procesador).render(articulo.body ?? '');
  const pagina = new URL(ruta(`/articulos/${articulo.id}/`), site);
  return (
    code
      // Los diagramas dependen del CSS del sitio: se sustituyen por su título.
      .replace(/<svg[\s\S]*?<\/svg>/g, (svg) => {
        const titulo = svg.match(/<title[^>]*>([\s\S]*?)<\/title>/)?.[1];
        return `<p><em>[Diagrama${titulo ? `: ${titulo}` : ''}. Está en la versión web.]</em></p>`;
      })
      .replace(/\b(href|src)="([^"]*)"/g, (todo, atributo, valor) =>
        /^[a-z][a-z\d+.-]*:/i.test(valor) ? todo : `${atributo}="${new URL(valor, pagina)}"`,
      )
  );
}

import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import notasAlMargen from './src/plugins/notas-al-margen.mjs';

// GitHub Pages publica el sitio en https://<usuario>.github.io/<repositorio>/.
// Con dominio propio: cambia `site`, elimina `base` y añade public/CNAME.
export default defineConfig({
  site: 'https://vthot4.github.io',
  base: '/diario-de-un-aprendiz',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (pagina) => !pagina.endsWith('/buscar/') })],
  markdown: {
    // unified (remark/rehype) en vez de Sätteri, el procesador por defecto de Astro 7:
    // KaTeX y las notas al margen son plugins de rehype.
    processor: unified({
      remarkPlugins: [remarkMath],
      // KaTeX antes que las notas: así una fórmula dentro de una nota llega ya renderizada al margen.
      rehypePlugins: [rehypeKatex, notasAlMargen],
      remarkRehype: {
        footnoteLabel: 'Notas',
        footnoteBackLabel: (i) => `Volver a la llamada ${i + 1}`,
      },
    }),
    shikiConfig: {
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
    },
  },
});

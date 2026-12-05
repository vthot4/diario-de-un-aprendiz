import type { APIContext } from 'astro';
import { ruta } from '../lib/sitio';

export function GET({ site }: APIContext) {
  const sitemap = new URL(ruta('/sitemap-index.xml'), site);
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`);
}

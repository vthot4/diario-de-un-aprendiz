import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import type { APIRoute, GetStaticPaths } from 'astro';
import { Resvg } from '@resvg/resvg-js';
import satori from 'satori';
import { articulos, numeroEntrada } from '../../lib/articulos';
import { CATEGORIAS, SITIO } from '../../lib/sitio';

// Tarjetas de 1200×630 para las vistas previas al compartir (Open Graph): una por artículo
// y `default.png` para el resto de páginas. Los colores son los del tema claro.
const PAPEL = '#f5f0e6';
const TINTA = '#1f1b16';
const TINTA_SUAVE = '#5f564b';
const RUBRICA = '#a8322d';
const COLOR_CATEGORIA = {
  ciencia: '#2f6b5a',
  informatica: '#2b5788',
  filosofia: '#8b4a26',
  miscelanea: '#6a5a86',
} as const;

// satori no lee woff2: se usan los woff estáticos de @fontsource/literata.
const fuente = (peso: 400 | 600) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/literata/files/literata-latin-${peso}-normal.woff`));
const fuentes = Promise.all([fuente(400), fuente(600)]).then(([regular, seminegrita]) => [
  { name: 'Literata', data: regular, weight: 400 as const, style: 'normal' as const },
  { name: 'Literata', data: seminegrita, weight: 600 as const, style: 'normal' as const },
]);

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({
  type,
  props: { style, children },
});

interface Tarjeta {
  antetitulo: string;
  color: string;
  titulo: string;
  texto: string;
}

export const getStaticPaths = (async () => {
  const lista = await articulos();
  const porArticulo = lista.map((a): [string, Tarjeta] => [
    a.id,
    {
      antetitulo: `${CATEGORIAS[a.data.categoria].nombre} · Entrada nº ${numeroEntrada(a.numero)}`,
      color: COLOR_CATEGORIA[a.data.categoria],
      titulo: a.data.titulo,
      texto: a.data.resumen,
    },
  ]);
  const general: [string, Tarjeta] = [
    'default',
    { antetitulo: `Cuaderno personal · ${SITIO.autor}`, color: RUBRICA, titulo: SITIO.titulo, texto: SITIO.descripcion },
  ];
  return [general, ...porArticulo].map(([id, tarjeta]) => ({ params: { id }, props: { tarjeta } }));
}) satisfies GetStaticPaths;

export const GET: APIRoute<{ tarjeta: Tarjeta }> = async ({ props: { tarjeta } }) => {
  const tamanoTitulo = tarjeta.titulo.length > 60 ? 54 : tarjeta.titulo.length > 30 ? 66 : 88;
  const arbol = el('div', { display: 'flex', flexDirection: 'column', width: 1200, height: 630, backgroundColor: PAPEL, fontFamily: 'Literata', color: TINTA }, [
    el('div', { width: 1200, height: 14, backgroundColor: tarjeta.color }),
    el('div', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: 1200, height: 616, padding: '50px 72px 56px' }, [
      el('div', { fontSize: 26, letterSpacing: 3, textTransform: 'uppercase', color: tarjeta.color }, tarjeta.antetitulo),
      el('div', { display: 'flex', flexDirection: 'column', width: 1056, gap: 24 }, [
        el('div', { fontSize: tamanoTitulo, fontWeight: 600, lineHeight: 1.1, letterSpacing: -1.5, lineClamp: 3 }, tarjeta.titulo),
        el('div', { fontSize: 28, lineHeight: 1.4, color: TINTA_SUAVE, lineClamp: 2 }, tarjeta.texto),
      ]),
      el('div', { display: 'flex', alignItems: 'center', gap: 14, fontSize: 30, fontWeight: 600 }, [
        el('div', { width: 14, height: 14, borderRadius: 7, backgroundColor: RUBRICA }),
        el('div', {}, SITIO.titulo),
      ]),
    ]),
  ]);

  const svg = await satori(arbol as Parameters<typeof satori>[0], { width: 1200, height: 630, fonts: await fuentes });
  const png = new Resvg(svg).render().asPng();
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};

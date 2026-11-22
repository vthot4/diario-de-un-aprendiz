#!/usr/bin/env node
// Crea un artículo nuevo en src/content/articulos/ con la fecha de hoy, marcado como borrador.
//
//   npm run nuevo -- "Título del artículo" --categoria filosofia --etiquetas identidad,metafísica
//
// Opciones:
//   --categoria   ciencia | informatica | filosofia | miscelanea   (por defecto: miscelanea)
//   --etiquetas   Lista separada por comas
import { existsSync, writeFileSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseArgs } from 'node:util';

const raiz = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const CATEGORIAS = ['ciencia', 'informatica', 'filosofia', 'miscelanea'];

const { values: v, positionals } = parseArgs({
  allowPositionals: true,
  options: {
    categoria: { type: 'string', default: 'miscelanea' },
    etiquetas: { type: 'string', default: '' },
  },
});

const fallo = (m) => { console.error(`✗ ${m}`); process.exit(1); };
const titulo = positionals.join(' ').trim();
if (!titulo) fallo('Falta el título: npm run nuevo -- "Título del artículo"');
if (!CATEGORIAS.includes(v.categoria)) fallo(`--categoria debe ser: ${CATEGORIAS.join(' | ')}`);

// Mismo criterio que `slug` en src/lib/sitio.ts.
const nombre = titulo
  .normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '')
  .toLowerCase()
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');
const archivo = join(raiz, 'src/content/articulos', `${nombre}.md`);
if (existsSync(archivo)) fallo(`Ya existe ${relative(raiz, archivo)}`);

const hoy = new Date().toLocaleDateString('sv-SE'); // AAAA-MM-DD en hora local
const etiquetas = v.etiquetas.split(',').map((t) => t.trim()).filter(Boolean);
const yaml = (s) => JSON.stringify(s);

writeFileSync(
  archivo,
  `---
titulo: ${yaml(titulo)}
resumen: ""
fecha: ${hoy}
categoria: ${v.categoria}
etiquetas: [${etiquetas.map(yaml).join(', ')}]
borrador: true
---

`,
);

console.log(`✓ ${relative(raiz, archivo)}`);
console.log('  Escribe el resumen y el texto. Quita `borrador: true` para publicarlo.');

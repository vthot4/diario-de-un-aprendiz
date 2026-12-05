# Diario de un aprendiz

### 👉 [vthot4.github.io/diario-de-un-aprendiz](https://vthot4.github.io/diario-de-un-aprendiz/)

Blog personal sobre ciencia, informática, filosofía y lo que se cruce por el camino.
Hecho con [Astro](https://astro.build) y publicado en GitHub Pages.

## En local

```sh
npm install
npm run dev      # http://localhost:4321/diario-de-un-aprendiz/
npm run build    # genera el sitio en dist/ y el índice del buscador (Pagefind)
npm run check    # comprueba tipos y frontmatter
```

## Escribir

```sh
npm run nuevo -- "El problema de la inducción" --categoria filosofia --etiquetas Hume,epistemología
```

Crea `src/content/articulos/el-problema-de-la-induccion.md` con la fecha de hoy y `borrador: true`.
El nombre del archivo es la dirección: `/articulos/el-problema-de-la-induccion/`.

Los tres artículos que hay ahora son de ejemplo, uno por categoría. Sirven de plantilla y se pueden borrar.

### Frontmatter

```yaml
---
titulo: El problema de la inducción
resumen: Una o dos frases. Sale en la lista, bajo el título y en el RSS.
fecha: 2026-11-22
categoria: filosofia            # ciencia | informatica | filosofia | miscelanea
etiquetas: [Hume, epistemología] # opcional, libres
actualizado: 2026-12-01         # opcional
borrador: true                  # opcional: solo se ve con `npm run dev`
imagen: { src: ./portada.jpg, alt: Descripción }   # opcional, ruta relativa al .md
---
```

El build falla si falta un campo o la categoría no existe. Las categorías, con su nombre y su
descripción, están en `src/lib/sitio.ts`.

El número de entrada (Nº 001, 002…) y los minutos de lectura se calculan solos.

### Fórmulas

LaTeX con KaTeX: `$E = mc^2$` en línea y, en bloque:

```md
$$
\int_0^\infty e^{-x^2}\,dx = \frac{\sqrt{\pi}}{2}
$$
```

### Notas al margen

Son las notas al pie normales de Markdown:

```md
Cuenta Plutarco que los atenienses conservaron el barco[^plutarco].

[^plutarco]: Plutarco, *Vida de Teseo*, 23.
```

En pantallas anchas salen en el margen, junto a la llamada; en el móvil, al final del artículo.
Una nota con listas o bloques de código se queda siempre al final
(`src/plugins/notas-al-margen.mjs`).

### Código

Bloques con el lenguaje indicado (` ```python `). Se resaltan en el build, con tema claro u oscuro según el sistema.

## Buscador, RSS y vistas previas

- **Buscar** (`/buscar/`): índice de todo el texto de los artículos con [Pagefind](https://pagefind.app). Se crea en
  `npm run build`; con `npm run dev` la página avisa de que no hay índice (usa `npm run build && npm run preview`).
- **RSS** (`/rss.xml`): lleva el artículo completo. Los diagramas SVG se sustituyen por su título, las fórmulas van en
  MathML y las notas al final (`src/lib/feed.ts`).
- **Vistas previas al compartir**: cada artículo tiene una tarjeta 1200×630 generada en el build
  (`src/pages/og/[id].png.ts`, con título, categoría y resumen). Si el frontmatter tiene `imagen`, se usa esa.
- **Sitemap** (`/sitemap-index.xml`) y `robots.txt` se generan solos.

## Diseño

Papel con grano, tinta oscura y rojo de rúbrica. Literata para el texto y JetBrains Mono para los datos.
Modo oscuro automático (`prefers-color-scheme`), respeta `prefers-reduced-motion` y tiene estilos de
impresión. Colores y tipografía: variables CSS al principio de `src/styles/global.css`.

## Publicar

Cada `git push` a `main` publica el sitio (`.github/workflows/deploy.yml`).
La primera vez: Settings → Pages → Source: **GitHub Actions**.

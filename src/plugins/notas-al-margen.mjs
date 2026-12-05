// Convierte las notas al pie de Markdown (`texto[^1]` … `[^1]: nota`) en notas al margen.
//
// Cada nota se copia junto a su llamada como <span class="nota-margen">. En pantallas anchas el CSS
// las saca al margen y oculta la lista final; en pantallas estrechas pasa lo contrario. Las notas con
// bloques que no caben en un <span> (listas, código…) se quedan solo en la lista final.

const esElemento = (n, tag) => n?.type === 'element' && (!tag || n.tagName === tag);
const clases = (n) => [n.properties?.className ?? []].flat();

function recorrer(nodo, visita, padre = null) {
  if (visita(nodo, padre) === false) return;
  for (const hijo of nodo.children ?? []) recorrer(hijo, visita, nodo);
}

/** Contenido de la nota como hijos en línea, o null si tiene bloques que no pueden ir en un <span>. */
function contenidoEnLinea(li) {
  const parrafos = (li.children ?? []).filter((n) => !(n.type === 'text' && !n.value.trim()));
  if (!parrafos.every((n) => esElemento(n, 'p'))) return null;
  return parrafos.map((p) => ({
    type: 'element',
    tagName: 'span',
    properties: { className: ['nota-parrafo'] },
    children: structuredClone(p.children.filter((n) => !(esElemento(n, 'a') && n.properties?.dataFootnoteBackref !== undefined))),
  }));
}

export default function notasAlMargen() {
  return (arbol) => {
    const notas = new Map();
    recorrer(arbol, (n) => {
      if (esElemento(n, 'section') && n.properties?.dataFootnotes !== undefined) {
        recorrer(n, (li) => {
          if (esElemento(li, 'li') && li.properties?.id) notas.set(li.properties.id, li);
        });
        return false;
      }
    });
    if (notas.size === 0) return;

    const inserciones = [];
    recorrer(arbol, (n, padre) => {
      if (!esElemento(n, 'sup') || !padre) return;
      const enlace = n.children.find((h) => esElemento(h, 'a') && h.properties?.dataFootnoteRef !== undefined);
      if (!enlace) return;
      const li = notas.get(String(enlace.properties.href).replace(/^#/, ''));
      const contenido = li && contenidoEnLinea(li);
      if (!contenido) return;
      const numero = enlace.children.map((h) => h.value ?? '').join('');
      li.properties.className = [...clases(li), 'en-margen'];
      inserciones.push({
        padre,
        tras: n,
        nota: {
          type: 'element',
          tagName: 'span',
          // La misma nota ya está en la lista final: el buscador no debe indexarla dos veces.
          properties: { className: ['nota-margen'], role: 'note', dataPagefindIgnore: '' },
          children: [
            { type: 'element', tagName: 'span', properties: { className: ['nota-numero'] }, children: [{ type: 'text', value: numero }] },
            ...contenido,
          ],
        },
      });
    });

    for (const { padre, tras, nota } of inserciones) {
      padre.children.splice(padre.children.indexOf(tras) + 1, 0, nota);
    }
  };
}

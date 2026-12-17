/** Un pedazo de título: texto común o la palabra destacada (en itálica). */
export type Tramo = { texto: string; destacado: boolean };

/**
 * Parte un título en tramos según los asteriscos: `selected *work*` →
 * `selected ` común + `work` destacado. Se usa para poner la palabra
 * destacada en `<em>` sin escribir HTML en los textos.
 */
export function destacar(titulo: string): Tramo[] {
  return titulo
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .map((parte) =>
      parte.startsWith('*') && parte.endsWith('*') && parte.length > 2
        ? { texto: parte.slice(1, -1), destacado: true }
        : { texto: parte, destacado: false },
    );
}

/** El título sin asteriscos (para `aria-label`, `<title>`, etc.). */
export function sinMarcas(titulo: string): string {
  return destacar(titulo)
    .map((t) => t.texto)
    .join('');
}

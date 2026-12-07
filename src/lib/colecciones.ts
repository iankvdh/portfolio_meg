/** Lo mínimo que hace falta para ordenar una colección. */
export type Ordenable = {
  data: { anio: number; orden?: number | undefined; titulo: string };
};

/**
 * Orden en que se muestran las colecciones: primero las que tienen `orden`
 * (de menor a mayor), después el resto de la más nueva a la más vieja, y a
 * igual año por título. No modifica el arreglo original.
 */
export function ordenarColecciones<T extends Ordenable>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const ordenA = a.data.orden ?? Number.POSITIVE_INFINITY;
    const ordenB = b.data.orden ?? Number.POSITIVE_INFINITY;
    if (ordenA !== ordenB) return ordenA - ordenB;
    if (a.data.anio !== b.data.anio) return b.data.anio - a.data.anio;
    return a.data.titulo.localeCompare(b.data.titulo, 'es');
  });
}

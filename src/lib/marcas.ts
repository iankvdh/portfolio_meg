/** Lo mínimo que hace falta para ordenar una marca. */
export type Ordenable = { data: { orden: number; nombre: string } };

/**
 * Orden de las marcas en "Selected work": por `orden` y, si empatan, por
 * nombre. No modifica el arreglo original.
 */
export function ordenarMarcas<T extends Ordenable>(items: T[]): T[] {
  return [...items].sort(
    (a, b) =>
      a.data.orden - b.data.orden ||
      a.data.nombre.localeCompare(b.data.nombre, 'es'),
  );
}
